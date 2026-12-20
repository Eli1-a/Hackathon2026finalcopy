import struct
import zlib
from collections import deque

src = 'logo-source.png'
dst = 'logo-transparent.png'
raw = open(src, 'rb').read()
assert raw[:8] == b'\x89PNG\r\n\x1a\n'
pos = 8
idat = bytearray()
while pos < len(raw):
    length = struct.unpack('>I', raw[pos:pos+4])[0]
    kind = raw[pos+4:pos+8]
    chunk = raw[pos+8:pos+8+length]
    pos += 12 + length
    if kind == b'IHDR':
        width, height, depth, color_type, _, _, interlace = struct.unpack('>IIBBBBB', chunk)
        assert depth == 8 and color_type in (2, 6) and interlace == 0
        channels = 3 if color_type == 2 else 4
    elif kind == b'IDAT':
        idat.extend(chunk)
    elif kind == b'IEND':
        break

decoded = zlib.decompress(bytes(idat))
stride = width * channels
rows = []
offset = 0
previous = bytearray(stride)
for _ in range(height):
    filter_type = decoded[offset]
    offset += 1
    row = bytearray(decoded[offset:offset+stride])
    offset += stride
    for i in range(stride):
        left = row[i-channels] if i >= channels else 0
        up = previous[i]
        up_left = previous[i-channels] if i >= channels else 0
        if filter_type == 1:
            row[i] = (row[i] + left) & 255
        elif filter_type == 2:
            row[i] = (row[i] + up) & 255
        elif filter_type == 3:
            row[i] = (row[i] + ((left + up) // 2)) & 255
        elif filter_type == 4:
            p = left + up - up_left
            pa, pb, pc = abs(p-left), abs(p-up), abs(p-up_left)
            predictor = left if pa <= pb and pa <= pc else up if pb <= pc else up_left
            row[i] = (row[i] + predictor) & 255
        elif filter_type != 0:
            raise ValueError('Unsupported PNG filter')
    rows.append(row)
    previous = row

def pixel(x, y):
    row = rows[y]
    i = x * channels
    return row[i], row[i+1], row[i+2]

def background(c):
    r, g, b = c
    return min(r, g, b) >= 238 and max(r, g, b) - min(r, g, b) < 18

seen = bytearray(width * height)
queue = deque()
def add(x, y):
    if 0 <= x < width and 0 <= y < height:
        p = y * width + x
        if not seen[p] and background(pixel(x, y)):
            seen[p] = 1
            queue.append((x, y))

for x in range(width):
    add(x, 0); add(x, height - 1)
for y in range(height):
    add(0, y); add(width - 1, y)
while queue:
    x, y = queue.popleft()
    add(x+1, y); add(x-1, y); add(x, y+1); add(x, y-1)

out = bytearray()
for y, row in enumerate(rows):
    out.append(0)
    for x in range(width):
        i = x * channels
        out.extend(row[i:i+3])
        out.append(0 if seen[y * width + x] else (row[i+3] if channels == 4 else 255))

def chunk(kind, data):
    return struct.pack('>I', len(data)) + kind + data + struct.pack('>I', zlib.crc32(kind + data) & 0xffffffff)

ihdr = struct.pack('>IIBBBBB', width, height, 8, 6, 0, 0, 0)
with open(dst, 'wb') as f:
    f.write(b'\x89PNG\r\n\x1a\n')
    f.write(chunk(b'IHDR', ihdr))
    f.write(chunk(b'IDAT', zlib.compress(bytes(out), 9)))
    f.write(chunk(b'IEND', b''))
print(dst, width, height)
