export type GL = WebGL2RenderingContext;
export interface Program { readonly use: () => void; readonly at: (name: string) => WebGLUniformLocation | null; readonly id: WebGLProgram }
export function program(gl: GL, vertex: string, fragment: string): Program {
  const id = gl.createProgram();
  for (const [kind, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(kind)!;
    gl.shaderSource(shader, `#version 300 es\nprecision highp float;precision highp int;\n${source}`);
    gl.compileShader(shader);
    gl.attachShader(id, shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(shader) ?? 'shader');
  }
  gl.linkProgram(id);
  if (!gl.getProgramParameter(id, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(gl.getProgramInfoLog(id) ?? 'link');
  const places = new Map<string, WebGLUniformLocation | null>();
  return { id, use: () => gl.useProgram(id), at: (name) => { if (!places.has(name)) places.set(name, gl.getUniformLocation(id, name)); return places.get(name)!; } };
}
export interface Target { readonly buffer: WebGLFramebuffer; readonly textures: readonly WebGLTexture[]; readonly width: number; readonly height: number; free(): void }
export function target(gl: GL, width: number, height: number, count: number): Target {
  const buffer = gl.createFramebuffer(), textures = Array.from({ length: count }, () => gl.createTexture());
  gl.bindFramebuffer(gl.FRAMEBUFFER, buffer);
  textures.forEach((texture, i) => {
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, width, height);
    for (const [name, value] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(gl.TEXTURE_2D, name, value);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, texture, 0);
  });
  gl.drawBuffers(textures.map((_, i) => gl.COLOR_ATTACHMENT0 + i));
  return { buffer, textures, width, height, free() { gl.deleteFramebuffer(buffer); textures.forEach((each) => gl.deleteTexture(each)); } };
}
