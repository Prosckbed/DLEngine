import {Renderer} from './Renderer.js'

class Engine {
    static run(canvas) {
        var obj = new Engine(canvas);
        obj.init();
        return obj;
    }

    constructor (canvas) {
        this.renderer = new Renderer(canvas)
    }

    init() {
        this.renderer.init();
    }

    tick() {

    }
}

export {Engine};