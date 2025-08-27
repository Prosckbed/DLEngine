class Renderer {
    constructor(canvas) {
        this.canvas = document.querySelector(canvas);

        this.gl = this.canvas.getContext("webgl2");
        
        if (this.gl == null) {
            alert("This Web Browser dosent support WebGL2");
            return;
        }
    
    }

    init() {
        const gl = this.gl;

        gl.clearColor(0.0,0.0,0.0,1.0);

        gl.clear(gl.COLOR_BUFFER_BIT);

        
    }
}

export {Renderer}