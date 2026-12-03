import{n as e,t}from"./rPC8JM0De-wb3e_Vqx.js";function n(e){return e}var r=class{gl;canvas=null;renderWidth;renderHeight;baseTexture;shaderCache=new Map;perLayerResultTextures=new Map;perLayerResultFrameBuffers=new Map;nopProgram;registeredTextures=new Map;registeredFunctions=new Map;constructor(n){this.canvas=n.canvas,this.renderWidth=n.renderWidth,this.renderHeight=n.renderHeight,this.canvas.width=this.renderWidth,this.canvas.height=this.renderHeight;let r=this.canvas.getContext(`webgl2`,{preserveDrawingBuffer:!1,alpha:!0,premultipliedAlpha:!1});if(r==null)throw Error(`Failed to initialize WebGL2 context`);this.gl=r,r.viewport(0,0,r.drawingBufferWidth,r.drawingBufferHeight);let i=new Float32Array([-1,-1,-1,1,1,1,-1,-1,1,1,1,-1]),a=r.createBuffer();r.bindBuffer(r.ARRAY_BUFFER,a),r.bufferData(r.ARRAY_BUFFER,i,r.STATIC_DRAW),n.image==null?(this.baseTexture=t(r),r.activeTexture(r.TEXTURE0)):(this.baseTexture=t(r),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,this.baseTexture),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,n.image.width,n.image.height,0,r.RGBA,r.UNSIGNED_BYTE,n.image),r.bindTexture(r.TEXTURE_2D,null)),this.nopProgram=e(this.gl,`#version 300 es
			in vec2 position;
			out vec2 in_uv;

			void main() {
				in_uv = (position + 1.0) / 2.0;
				gl_Position = vec4(position * vec2(1.0, -1.0), 0.0, 1.0);
			}
		`,`#version 300 es
			precision mediump float;

			in vec2 in_uv;
			uniform sampler2D u_texture;
			out vec4 out_color;

			void main() {
				out_color = texture(u_texture, in_uv);
			}
		`);let o=r.getAttribLocation(this.nopProgram,`position`);r.vertexAttribPointer(o,2,r.FLOAT,!1,0,0),r.enableVertexAttribArray(o);for(let[e,t]of Object.entries(n.functions)){let n=this.extractUniformNamesFromShader(t.shader);this.registeredFunctions.set(e,{...t,id:e,uniforms:n})}}extractUniformNamesFromShader(e){let t=/uniform\s+\w+\s+(\w+)\s*;/g,n=[],r;for(;(r=t.exec(e))!==null;)n.push(r[1].replace(/^u_/,``));return n}renderLayer(t,n,r=!1){let i=this.gl,a=this.registeredFunctions.get(t.functionId);if(a==null)return;let o=this.shaderCache.get(a.id),s=o??e(this.gl,`#version 300 es
			in vec2 position;
			uniform bool u_invert;
			out vec2 in_uv;

			void main() {
				in_uv = (position + 1.0) / 2.0;
				gl_Position = u_invert ? vec4(position * vec2(1.0, -1.0), 0.0, 1.0) : vec4(position, 0.0, 1.0);
			}
		`,a.shader);o??this.shaderCache.set(a.id,s),i.useProgram(s);let c=i.getUniformLocation(s,`in_resolution`);i.uniform2fv(c,[this.renderWidth,this.renderHeight]);let l=i.getUniformLocation(s,`u_invert`);i.uniform1i(l,+!!r),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,n);let u=i.getUniformLocation(s,`in_texture`);i.uniform1i(u,0),a.main({gl:i,program:s,params:t.params,u:Object.fromEntries(a.uniforms.map(e=>[e,i.getUniformLocation(s,`u_`+e)])),width:this.renderWidth,height:this.renderHeight,textures:this.registeredTextures}),i.drawArrays(i.TRIANGLES,0,6)}render(e){let n=this.gl;if(e.length===0){n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.baseTexture),n.useProgram(this.nopProgram),n.uniform1i(n.getUniformLocation(this.nopProgram,`u_texture`),0),n.drawArrays(n.TRIANGLES,0,6);return}let r=this.baseTexture;for(let i of e){let a=i===e.at(-1),o=this.perLayerResultTextures.get(i.id),s=o??t(n);if(o??this.perLayerResultTextures.set(i.id,s),n.bindTexture(n.TEXTURE_2D,s),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,this.renderWidth,this.renderHeight,0,n.RGBA,n.UNSIGNED_BYTE,null),n.bindTexture(n.TEXTURE_2D,null),a)n.bindFramebuffer(n.FRAMEBUFFER,null);else{let e=this.perLayerResultFrameBuffers.get(i.id),t=e??n.createFramebuffer();e??this.perLayerResultFrameBuffers.set(i.id,t),n.bindFramebuffer(n.FRAMEBUFFER,t),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,s,0)}this.renderLayer(i,r,a),r=s}}registerTexture(e,n){let r=this.gl,i=this.registeredTextures.get(e);i!=null&&(r.deleteTexture(i.texture),this.registeredTextures.delete(e));let a=t(r);r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,a),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,n.width,n.height,0,r.RGBA,r.UNSIGNED_BYTE,n),r.bindTexture(r.TEXTURE_2D,null),this.registeredTextures.set(e,{texture:a,width:n.width,height:n.height})}unregisterTexture(e){let t=this.gl,n=this.registeredTextures.get(e);n!=null&&(t.deleteTexture(n.texture),this.registeredTextures.delete(e))}hasTexture(e){return this.registeredTextures.has(e)}getKeysOfRegisteredTextures(){return this.registeredTextures.keys()}changeResolution(e,t){(this.renderWidth!==e||this.renderHeight!==t)&&(this.renderWidth=e,this.renderHeight=t,this.canvas&&(this.canvas.width=this.renderWidth,this.canvas.height=this.renderHeight),this.gl.viewport(0,0,this.renderWidth,this.renderHeight))}destroy(e=!0){this.gl.deleteProgram(this.nopProgram);for(let e of this.shaderCache.values())this.gl.deleteProgram(e);this.shaderCache.clear();for(let e of this.perLayerResultTextures.values())this.gl.deleteTexture(e);this.perLayerResultTextures.clear();for(let e of this.perLayerResultFrameBuffers.values())this.gl.deleteFramebuffer(e);this.perLayerResultFrameBuffers.clear();for(let e of this.registeredTextures.values())this.gl.deleteTexture(e.texture);if(this.registeredTextures.clear(),this.gl.deleteTexture(this.baseTexture),e){let e=this.gl.getExtension(`WEBGL_lose_context`);e&&e.loseContext()}}};export{n,r as t};