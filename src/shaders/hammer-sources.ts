// 只移动完整的静态着色器文本，保留 GLSL 换行与预处理指令。按原场景延迟加载。
export const vertexSource1 = `
  attribute vec4 fragmentCenter, tumble;
  varying vec3 worldPoint, split;
  varying vec2 furnace;
  varying float visibility;

  mat2 turn(float a) {
    float c = cos(a), s = sin(a);
    return mat2(c, s, -s, c);
  }

  void main() {
    vec2 seed = tumble.xy;
    float age = tumble.z;
    vec3 chip = position;
    chip.y *= .56 + seed.x * .92;
    chip.z *= .54 + seed.y * .61;
    chip.x += chip.y * (seed.y - .5) * .54;
    split = vec3(position.xz, step(0., position.y));
    if (tumble.w < 0.) {
      chip = position * vec3(1., 1.99, 1.21);
      split = chip;
    }
    chip.xy *= turn(6.28 * seed.y + age * (3.7 + seed.x * 9.));
    chip.xz *= turn(6.28 * seed.x + age * (seed.y * 16. - 8.));
    worldPoint = fragmentCenter.xyz + chip * fragmentCenter.w;
    furnace = vec2(tumble.w, seed.x);
    vec4 view = viewMatrix * vec4(worldPoint, 1.);
    visibility = smoothstep(.9, 2.6, -view.z);
    gl_Position = projectionMatrix * view;
  }
`
