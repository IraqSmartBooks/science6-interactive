(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.currentSoundStreamInMovieclip;
	this.soundStreamDuration = new Map();
	this.streamSoundSymbolsList = [];

	this.gotoAndPlayForStreamSoundSync = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.gotoAndPlay = function(positionOrLabel){
		this.clearAllSoundStreams();
		var pos = this.timeline.resolve(positionOrLabel);
		if (pos != null) { this.startStreamSoundsForTargetedFrame(pos); }
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		this.clearAllSoundStreams();
		this.startStreamSoundsForTargetedFrame(this.currentFrame);
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
		this.clearAllSoundStreams();
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
		this.clearAllSoundStreams();
	}
	this.startStreamSoundsForTargetedFrame = function(targetFrame){
		for(var index=0; index<this.streamSoundSymbolsList.length; index++){
			if(index <= targetFrame && this.streamSoundSymbolsList[index] != undefined){
				for(var i=0; i<this.streamSoundSymbolsList[index].length; i++){
					var sound = this.streamSoundSymbolsList[index][i];
					if(sound.endFrame > targetFrame){
						var targetPosition = Math.abs((((targetFrame - sound.startFrame)/lib.properties.fps) * 1000));
						var instance = playSound(sound.id);
						var remainingLoop = 0;
						if(sound.offset){
							targetPosition = targetPosition + sound.offset;
						}
						else if(sound.loop > 1){
							var loop = targetPosition /instance.duration;
							remainingLoop = Math.floor(sound.loop - loop);
							if(targetPosition == 0){ remainingLoop -= 1; }
							targetPosition = targetPosition % instance.duration;
						}
						instance.loop = remainingLoop;
						instance.position = Math.round(targetPosition);
						this.InsertIntoSoundStreamData(instance, sound.startFrame, sound.endFrame, sound.loop , sound.offset);
					}
				}
			}
		}
	}
	this.InsertIntoSoundStreamData = function(soundInstance, startIndex, endIndex, loopValue, offsetValue){ 
 		this.soundStreamDuration.set({instance:soundInstance}, {start: startIndex, end:endIndex, loop:loopValue, offset:offsetValue});
	}
	this.clearAllSoundStreams = function(){
		this.soundStreamDuration.forEach(function(value,key){
			key.instance.stop();
		});
 		this.soundStreamDuration.clear();
		this.currentSoundStreamInMovieclip = undefined;
	}
	this.stopSoundStreams = function(currentFrame){
		if(this.soundStreamDuration.size > 0){
			var _this = this;
			this.soundStreamDuration.forEach(function(value,key,arr){
				if((value.end) == currentFrame){
					key.instance.stop();
					if(_this.currentSoundStreamInMovieclip == key) { _this.currentSoundStreamInMovieclip = undefined; }
					arr.delete(key);
				}
			});
		}
	}

	this.computeCurrentSoundStreamInstance = function(currentFrame){
		if(this.currentSoundStreamInMovieclip == undefined){
			var _this = this;
			if(this.soundStreamDuration.size > 0){
				var maxDuration = 0;
				this.soundStreamDuration.forEach(function(value,key){
					if(value.end > maxDuration){
						maxDuration = value.end;
						_this.currentSoundStreamInMovieclip = key;
					}
				});
			}
		}
	}
	this.getDesiredFrame = function(currentFrame, calculatedDesiredFrame){
		for(var frameIndex in this.actionFrames){
			if((frameIndex > currentFrame) && (frameIndex < calculatedDesiredFrame)){
				return frameIndex;
			}
		}
		return calculatedDesiredFrame;
	}

	this.syncStreamSounds = function(){
		this.stopSoundStreams(this.currentFrame);
		this.computeCurrentSoundStreamInstance(this.currentFrame);
		if(this.currentSoundStreamInMovieclip != undefined){
			var soundInstance = this.currentSoundStreamInMovieclip.instance;
			if(soundInstance.position != 0){
				var soundValue = this.soundStreamDuration.get(this.currentSoundStreamInMovieclip);
				var soundPosition = (soundValue.offset?(soundInstance.position - soundValue.offset): soundInstance.position);
				var calculatedDesiredFrame = (soundValue.start)+((soundPosition/1000) * lib.properties.fps);
				if(soundValue.loop > 1){
					calculatedDesiredFrame +=(((((soundValue.loop - soundInstance.loop -1)*soundInstance.duration)) / 1000) * lib.properties.fps);
				}
				calculatedDesiredFrame = Math.floor(calculatedDesiredFrame);
				var deltaFrame = calculatedDesiredFrame - this.currentFrame;
				if((deltaFrame >= 0) && this.ignorePause){
					cjs.MovieClip.prototype.play.call(this);
					this.ignorePause = false;
				}
				else if(deltaFrame >= 2){
					this.gotoAndPlayForStreamSoundSync(this.getDesiredFrame(this.currentFrame,calculatedDesiredFrame));
				}
				else if(deltaFrame <= -2){
					cjs.MovieClip.prototype.stop.call(this);
					this.ignorePause = true;
				}
			}
		}
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib._16024105 = function() {
	this.initialize(img._16024105);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,1600,1014);


(lib._6dpi20 = function() {
	this.initialize(img._6dpi20);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,48,48);


(lib.COVER = function() {
	this.initialize(img.COVER);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,800,545);


(lib.Layer0 = function() {
	this.initialize(img.Layer0);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,838,1729);


(lib.Tomato_Branch_PNG_Clipart481 = function() {
	this.initialize(img.Tomato_Branch_PNG_Clipart481);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,388,500);// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.txt1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AhVAVIADgDIADAEIgCACIgEgDgAhPAVIACgDIAEADIgCADIgEgDgABAAPIADgDIAEADIgDADIgEgDgAhBAPIABgBIAEABQAEAAAEgEIACgCIABgCIgCAAQgIAAgBgHQAAAAABAAQAAgBAAAAQAAgBAAAAQABgBAAAAQACgDACAAQACAAACADIADAGIADAAIADgBIACgCIABgCIACgCIAAADIAAABIABABIAHgGIACgCIAEgBQADAAACACQACACgBADIgBAEIAFAAIADgBQAAAAABgBQAAAAAAAAQAAgBAAAAQAAAAAAAAIAAgQIgBgDIABgCIACgCIAAAAQAAADADAEIgCABIAAAGIAAAFIgBAGIgBACIgCACIgDABIgCAAIgJgBIgGABQgHAAgCgEQgCAEgEAAIgDAAIAAADIgDADIgDAEIgDABQgEAAgFgDgAgcgCIgFAEIAFABIAEgBIAEgBQABAAAAAAQABAAAAgBQAAAAAAAAQAAAAAAAAIgBgDQgBAAAAAAQgBgBAAAAQgBAAAAAAQAAAAgBAAQgCAAgDACgAgxADQgBgDgCgBQAAAAAAAAQAAgBgBAAQAAAAgBAAQAAAAAAAAIgDABIgBABQAAAAAAAAQAAABABAAQAAAAABABQABAAABAAIAFABIAAAAgAhUAOIgEgCQgDgDAAgFIABgEIABgEIABABIgBAFQAAADACADQADADADAAQAFAAAEgCIAEgDIgDgCIgHgBIACgDIAEAAIABgBIgDgIIACgDIAAAAQADAGAAADQAAACgCACIAEABIABADIgCAEQgFAGgIAAIgDgBgABZAHIAAgGIAAgCIgBgSIADgDIAAAAIABAVIAAAEIgBACIgBACgAABABIAAgCIgBgSIADgDIABAVIAAAEIgBACIgCACIAAgGgABJAHQgEAAgBgDIgDACIgDABIgCAAQgEAAgCgDIgCACIgEABIgBAAIgDgBIgCgBQAAAAgBgBQAAAAAAAAQAAgBAAAAQAAgBAAAAIgBgEIgBgSIADgDIABAAIAAAKIAAAMIAAABQAAAAAAAAQAAABAAAAQABABAAAAQABAAAAAAIACABIABAAIADgBIACgCIABgCIACgCIAAABIgBADIABACIAEABIACAAIACgBIACgCIACgCIACgCIAAABIgBADIABACIADABIACAAIADgBQAAAAABgBQAAAAAAAAQAAgBAAAAQABAAAAAAIgBgQIAAgDIABgCIABgCIAAAAQAAADACAEIgBABIAAAGIAAAFQABAEgCACIgBACIgBACIgFABgAAYAEIACgBQgBAAgBgBQgBAAAAAAQgBgBAAAAQAAgBAAAAIABgCIABgCIACgBIADgBIACABIABABIgCADIgBgBIgBgBIgCAAIAAABIgBABIABABIABAAIACABIAGgBIAAABIgCADQgGAAgEADgAAzgLIACgDIADADIgCADIgDgDgAgdgPIACgDIAEADIgDADIgDgDgAhNgPIACgBIgCgBIgBgBQAAgBABAAQAAAAAAgBQAAAAAAAAQABgBAAAAQAAAAABgBQAAAAABAAQAAgBABAAQAAAAABAAIABABIAAABIgBACIAAgBIgBAAIgCAAIAAABIABABIACAAIADAAIgBACIgIADg");
	this.shape.setTransform(7.5,0.675);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer 3
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(0,51,102,0.8)").s().p("AiBAiQgOAAgKgKQgKgKAAgOIAAAAQAAgNAKgKQAKgKAOAAIEDAAQAOAAAKAKQAKAKAAANIAAAAQAAAOgKAKQgKAKgOAAg");
	this.shape_1.setTransform(7.1,0.425);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-9.3,-3,32.8,6.9);


(lib.text154 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#333333").s().p("AgtBGQAAgGACgGQAEgJAHgKQAIgJAPgLQAWgTAIgKQAIgLAAgKQAAgKgIgHQgHgHgMAAQgLAAgHAHQgIAIAAANIgSgCQACgUAMgKQAMgKATAAQAUAAAMALQALALAAAQQAAAJgDAIQgEAIgIAIQgIAJgSAQIgTASIgHAJIBDAAIAAAQg");
	this.shape.setTransform(49.4958,18.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("Ag1BhQgYgPgMgaQgNgZAAgcQAAg1AdgdQAdgfAsAAQAeAAAYAOQAYAOAMAaQANAZAAAfQAAAhgOAaQgNAZgYAOQgYANgcAAQgdAAgYgOgAgzhBQgVAVAAAvQAAAnAUAWQAVAXAfAAQAgAAAVgXQAUgXAAgpQAAgZgIgTQgJgUgRgLQgSgLgVAAQgdABgWAUg");
	this.shape_1.setTransform(34.275,10.3);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#333333").s().p("AgyBhQgWgOgKgbQgMgaAAgeQAAgiANgZQAMgZAZgNQAXgNAcAAQAfAAAXAQQAVARAJAeIgcAGQgHgXgPgLQgOgLgWAAQgXAAgQANQgSALgGAUQgHAUAAAWQAAAaAIAUQAIAVARAJQARALASAAQAZAAAQgOQAQgNAGgcIAdAHQgJAjgXATQgYASghAAQgiAAgWgOg");
	this.shape_2.setTransform(12.45,10.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-0.5,-8.1,67.9,61.2);


(lib.shape158 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CCF5FF").s().p("AjIChQhUhGAAhjQAAgtAQgmQALBEAsAzQA2A/BAgWQAygSBFhMQBFhOAQg5QAMgkgJgiQAxARApAjQBTBGAABkQAABjhTBGQhUBGh2AAQh1AAhThGg");
	this.shape.setTransform(42.1,74.125);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#66CFE8").s().p("AkdGYQh3hmAAiRQABhaAghMQATgvA3hWQBRh9AmhhQA7iWB3AAQB6AAA4CWQAjBbBQB4QA6BXAVAxQAgBOAABgQAACRh2BmQh3BninAAQinAAh2hngAiMlZQgnBihUCDQg2BSgSAqQgcBGAABTQAACABrBbQBrBbCVAAQCWAABshbQBrhbAAiAQgBhYgehIQgSgsg4hUQhRh5gmhhQgvh9heAAQhcAAgwB9g");
	this.shape_1.setTransform(43.45,54.075);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#A6EDFF").s().p("AkAF8QhrhbAAiAQAAhTAchGQASgqA2hSQBUiDAnhiQAwh9BcAAQBeAAAvB9QAmBhBRB5QA4BUASAsQAeBIABBYQAACAhrBbQhsBbiWAAQiVAAhrhbgAjfhjQg8BDgBBfQAAAYADAWQgRAmAAAsQABBkBTBGQBTBHB3AAQB0AABUhHQBThGAAhkQAAhjhThHQgoghgygSQgHgigcgfQg6hFhUgBIgDAAQhSAAg7BCgAgmmUQgZAKgLAZQgMAcADAsQABAwAXAKQAXAJAkggQAfgdAMgcQALgZgKgYQgKgZgZgKQgLgGgNAAQgMAAgLAFg");
	this.shape_2.setTransform(43.45,54.075);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AkyGtQiAhvAAieQAAhgAjhRQAUgyA5hYQBQh8AkhcQBCipCMAAQCNAABBCpQAiBWBOB3QA7BZAWA0QAkBUAABlQgBCeh/BvQiABwizAAQizAAh/hwgAiyloQgmBghRB+Qg3BWgTAvQggBMgBBZQAACSB3BmQB2BnCnAAQCnAAB3hnQB2hmAAiSQAAhggghOQgVgxg6hWQhQh4gjhbQg4iWh6AAQh3AAg7CWgAjjDkQgrg0gLhDQgDgWAAgYQABhgA8hDQA9hDBTABQBUACA6BFQAcAfAHAiQAJAhgLAkQgRA6hFBNQhFBOgyARQgQAGgQAAQguAAgogvgAg7jvQgXgKgBgxQgDgrAMgdQALgYAZgKQAYgKAXALQAZAJAKAaQAKAYgLAYQgMAdgfAdQgcAZgUAAQgGAAgFgCg");
	this.shape_3.setTransform(43.45,54.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,86.9,108.2);


(lib.shape149 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#D98248").s().p("AAJAxQAEg0gGgbQAJAEADAAIABAAIABAAQAEARgGAVIAAAAQgHAgAAAFgAAPgnIAAgCIACAFgAgWgwIAEADIgCAAg");
	this.shape.setTransform(1.5714,12.9);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E19562").s().p("AAiCnIAGgyIADAAQgBAFAJAFIAAABIABABIAAAAIACABIABABIAdALIgJAkgAAGCkQAOg3gCgjQgDgggFgUIACAAIAMAHIADA0QACAmgLAvgAgGCkIgIgCIADgnIADghIAAgfIgDgTIgBgBIgGgQIAAgBIgRggIgDgGIAAgCIgDgOIAAgEQgLg6AIgKQgEACgFAiQgGAqAYAvIghA7IgsgQIAcgsQAOgXgBg0QgCg1AOgYIARgaIACgBIgBAAQApgkA5AkIAFANIAVAuQAKAVAKAqQALAqgBAtQgCAqgIAnIgqgQIgCgBIAIgeQAJgngQgbQgPgYgXgSQgUgQgEgcQgGgcAIglIABgKQgFAEgJAXQgNAkAHAZQAGAZAYATIAIAGIACACIABABQAOANAKAQIAAACIg8gdIgFgCIANAKQAEAOACAkQACAkgEAkIgDAig");
	this.shape_1.setTransform(-1.5207,6.0625);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("ABNCxIgygMIghgIIgVgHIABgNIAAAAIABgeIADgkQACgOgCgNIgEgUIgcA2IgGADIgFAAIg8gXIgDgDIgCgFIABgFQAQgXARgjQARglgDgnQgCgmAQgXQAJgOAUgLIgRAaQgOAYABA0QABA0gOAYIgbArIArARIAig8QgZguAHgqQAFgiADgCQgIAKALA6IABADIADAOIAAACIACAGIASAhIAAAAIAFAQIABABIAEAUIAAAeIgEAhIgDAnIAJADIAAAAIADgiQAFglgDgkQgCgkgEgNIgMgLIAFADIA7AcIADACIgCgEQgLgPgOgNIAAgBIgDgCIgIgHQgXgTgHgZQgHgZAOgjQAJgXAFgFIgCALQgHAlAFAbQAEAdAUAPQAXATAQAYQAQAagKAoIgHAdIACABIApAQQAIgmACgqQABgtgKgqQgLgrgJgUIgVguIgGgNIABAAQAdAeAIAPQANAbAMAtQAMAtgFBGQgFBHgHAAIgIACIgQApIgDAEIgEACIgFABgAArBkIgGAxIAoALIAKgkIgdgLIgBAAIgCgBIgBgBIAAgBIgBAAQgIgFAAgFQAAgFAIggIAAAAQAGgWgFgSIAAAAIgCABQgCAAgJgEQAGAagEA2gAAMAFQAFAUADAgQACAjgOA2IAMACQALgvgCglIgDg0IgMgIIgDgCg");
	this.shape_2.setTransform(-1.7867,7.825);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-14.8,-11.7,26.1,37.3);


(lib.shape148 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#4B0101").s().p("AhnArQABgQgHggIgBgKQARAPA5ABQA4ABApgRQApgTALgPQgDAagHAPQhAAAgwA4IgBACgAhwgXIAAgBIABABg");
	this.shape.setTransform(194.2,297.625);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#B71D0D").s().p("AAugXQgPAYgfALQgTAIgaAEQApgsAygDg");
	this.shape_1.setTransform(199.2,300.2);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgkAcQg5gBgRgQIgCgGIAtADIBFgDQApgFBFgbIABABIAAAEQgLAPgpASQgnARg0AAIgGAAg");
	this.shape_2.setTransform(194.225,294.9026);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AiGA4QgLgHAwADQADgRgKgtIgYgMIgGgDIgcgPIgBgBQgBAAAAgBQAAAAAAAAQAAAAAAAAQABABABAAIAiAJIBGAKQAqADA9gOQA+gNAVgKIgKgTIAFAEIASAOIANAJIALAHIgYgDIgFAmQgJAwg7AYQgYAKgnAAQg2AAhVgUgAhdgFIACAJQAGAhgBAQIBdAHIABgCQAwg5BAAAQAHgOADgaIAAgEIAAgBIAAAAQhGAbgpAGIhFADIgsgDgAAVA7QAagDATgIQAggLAQgZQg0ADgpAsgAhfgNIABAAIgBgBg");
	this.shape_3.setTransform(192.4611,296.6137);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer 1
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AggADIgMgHQAuAMAqgUIgHAHQgSASgTAAQgPAAgRgKg");
	this.shape_4.setTransform(192.3,305.8097);

	this.timeline.addTween(cjs.Tween.get(this.shape_4).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(175.9,289.1,33.099999999999994,18);


(lib.shape146 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#E19562").s().p("AgHCeIAAAAIgCgCIghg3QgKgtAAgxIgFgaIgIAaQAAAyALAvIABACIATAhQgQgMgHgKQgUgwgFgsQgCg4AHgpQAJg8ASgYIAKgNIgBAAIAAgBIAFgBIAfACIANADIAAABIAAgBIADABIAGAGIARAWIAOAYIAPAiIACAFIAFAfQgDATAAANQAAAKAEAPIAGASIAGAMIgxAGQgCgUgIgbIgKgfIgQgfQADAfACAIQgEA6ADAlIAAABIATA3IAAAAIAKAeIgfALg");
	this.shape.setTransform(0.1015,4.975);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AgFCxIgDgCIgKgRIgWgPQgVgPgIgOIgBAAQgVgygEgtIAAgBQgCg5AGgrQAKhAAkgeIAEgBIAAAAIgJANQgTAYgJA8QgGApACA4QAEAsAUAwQAHAKARAMIgUghIgBgCQgLguAAgyIAJgbIAEAbQAAAwALAtIAhA4IABABIAAAAIAIAOIAfgLIgKgeIgBAAIAAAAIgSg3IAAgBQgDglAEg6QgDgHgDggIARAfIAJAgQAIAaACAUIAxgGIgFgMIgGgSQgEgOAAgLQAAgNADgTIgGgfIgCgFIgOghIgOgZIgRgVIgGgHIAOAGIASAWIAOAXIAFAJQAJAQAEAPIAGAfIgBACIgCAeIADAaIAOAiIABADIgBADIgBABIglAFIgZABIgCAAIgDAAQgGgBABgGQABgGgJgoQgCAmADAaIASA2IAMAlIAAAEIgEAEIgpAOg");
	this.shape_1.setTransform(0.1515,5.75);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#D98248").s().p("AAhCXIAAgBIAAABgAgdiWIAAABIgDABg");
	this.shape_2.setTransform(-1.075,2.975);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-9.5,-12.2,19.3,35.8);


(lib.shape139 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","rgba(255,255,255,0)"],[0.247,1],0,0,0,0,0,115.3).s().p("Ah+R5IBHupImXNPIjbh/IIRsHIsHIRIh/jcINPmWIupBHIAAj9IOpBHItPmXIB/jbIMHIRIoRsHIDbh/IGXNPIhHupID9AAIhHOpIGWtPIDcB/IoRMHIMHoRIB/DbItPGXIOphHIAAD9IuphHINPGWIh/DcIsHoRIIRMHIjcB/ImWtPIBHOpg");
	this.shape.setTransform(114.5,114.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,229,229);


(lib.shape83 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#626473").s().p("ABzDrIg1gVQgagMgYgNIgBAAIikhPQgWgLABgUQABgUAMgPIAagbIAUgRIAAAAQgeALgVAOIgBgcQgBgpgJhbQAJgnAZgYQAYgXAhgIIBCgIQAhAAAfALQAcALAZAWQAZAVAKAhIACARIAVDMIgggxQgMgUgIgUQADAdAKAXQALAWANAUIAVAfIAKAMIAGAPQACAMgDAVQgDAUgQAYQgMAQgQAAQgHAAgHgDg");
	this.shape.setTransform(1.1818,5.1982);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AB8EBQkuiFgHgQQgIgQACgSQACgRAFgLQABgegDgmIgIh5IABgIQADgfAYgWQAYgXAdgLQAegMAfgDIA+gDQAgAEAcAQQAcAQAVAZQAUAZAHAeIADALIAWDkIAPAYQAGALACANQAEAZgJAYQgKAagRAUQgOAPgSAAIgGAAgAh0AAIgUARIgaAaQgMAQgBAUQgBAUAWAKICkBPIABABQAYANAaALIA1AWQAZAKARgYQAQgXADgVQADgUgCgMIgGgPIgKgNIgVgeQgNgVgLgWQgKgWgDgeQAIAVAMATIAgAxIgVjLIgCgSQgKgggZgWQgZgWgcgKQgfgMghABIhCAHQghAIgYAYQgZAXgJAnQAJBbABApIABAcQAVgNAegLg");
	this.shape_1.setTransform(1.276,5.2459);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-18.2,-20.5,39,51.5);


(lib.shape82 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFCC33").s().p("AgUAXQgJgJAAgOQAAgMAJgKQAIgKAMABQAMgBAJAKQAJAKAAAMQAAAOgJAJQgJAKgMAAQgMAAgIgKg");
	this.shape.setTransform(13.55,0.15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer 1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#5A8E24").s().p("AiuA2IgaAAQACgiALgWQALgWAMgJIANgKQAVgLAYgBQAWACAUAJIACABQATALAMATICJgPIgGgKIAcAAIA8gHIAIAjQAHAcgFAjQhtADhkAAQhUAAhPgCgABrABIAAAAIAAgBg");
	this.shape_1.setTransform(0.3042,0.1386);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#666666").s().p("AjIBDIGRAAIAAANImRAEgAAnhCQgCgNAMgEQAXAIAiACQAhACAdgJQAcgIgFAcQgaAMgcAAIgRABQgoAAgpgTg");
	this.shape_2.setTransform(0.05,0.025);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AjUBfIAAgQIABgXQADgfALgaQALgdAZgQIAKgHIAXgHIAogDIAVAFIAHACIABAAIBSgMQAGgeAbAHIAtAGQAmABAggIQAfgIABAjQAAAKgDAHQAEAGAGAgQAGAhgGBIgAjJBVIGSgFIAAgNImRAAgAiVgpIgMAJQgMAJgLAWQgMAWgBAjIAaAAQCsAFDIgGQAFgkgHgcIgJgjIg7AHIgcAAIAFAKIiIAQQgNgUgSgKIgDgBQgTgKgXgCQgYABgVAMgAgvgxQAVARADALIAXgEQgOgWgPgFgAgPg2QAFACAXAaIAagDIgkgbgAALgbIAAAAgAARg5IAjAaIAigDIg6gagAAnhBQAxAWAxgFQAbABAbgMQAFgdgcAJQgdAIgigCQghgCgXgIQgNAEADAOgABtACIAAAAIABABg");
	this.shape_3.setTransform(0.0565,-0.0003);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#D9D9D9").s().p("AhCgIIASgCQAPAFAPAVIgYADQgDgKgVgRgAgigMIATgDIAjAaIgZAEQgYgZgFgCgAgBgQIAKgCIA6AYIgiADg");
	this.shape_4.setTransform(1.975,-4.175);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-21.2,-9.4,42.599999999999994,18.9);


(lib.plant45 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 2
	this.instance = new lib.Tomato_Branch_PNG_Clipart481();
	this.instance.setTransform(-70.85,-156.75,0.25,0.25,14.9981);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer 1
	this.instance_1 = new lib.Layer0();
	this.instance_1.setTransform(-130.3,-268.85,0.311,0.311);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-130.3,-268.8,260.70000000000005,537.7);


(lib.knsgkasg = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("Ah/CJIAcguQAVgTAPgGIAAgDQhEgYAAgxQAAgZANgYQALgUARgQQAWgVAfgNQAdgMAYAAQAZAAARANQASANAAAVQAAAfgcAcIgEAAQgIgWgKgNQgNgPgTAAQgNAAgQAGQgPAFgJAGQgSALAAALQAAAXAYAQQAPAJAVAIQAVAGAWAAQAzAAA1gJIACAFIgeA9QiCAPhcA2g");
	this.shape.setTransform(-36.0915,333.6338,1.3824,1.3824);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AhnDlQglgYgVgsQgSgqAAg3QAAgiANgmQALgdAVgpQAfgzAqgrQAAgTAJg4IAKgEQAXAWBbBHQBUBGAMAyQAMAjAAAwQAAAkgLAnQgMAqgSAVQhABFhYAAQg3AAgjgXgAiFA0QAAApAmAeQAmAeAxAAQA7AAA3gpQAhgYAAgZQAAgggogwQgtg2hKgqQhxBaAABLg");
	this.shape_1.setTransform(-95.6,328.325);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AjnHGQgeAAgQgUQgLgQgBgTQABgVALgNQAQgTAeAAIA2AAQCZAABFgqQAvgfAAgPQAAgvg7hPQhGhhi1iKQgegYAAg2QAAgWATggQATgbAtgYQBzg5FPhuIAEAHQgXAsgnA7QhEARhDAYQh/AtiTBAIAAADICIA1IgTAqQBjBSA2BIQA8BPAABBQAAA5gQAtQgNAugZAZQgqAlg/ATQhLAWhvAAg");
	this.shape_2.setTransform(115.45,-316.55);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AiODsQAegqAkglQArAjAyA2QghAygcAcQgxgvgxgpgAARDiQAjgvAfggQAsAgA0A4QgjAzgdAbQgqgpg4gugADHgJQiFAAgnhWIgDAAQgWApgtAXQgsAWg3AAIgPAAQghAAgPgUQgMgQAAgTQAAgVAMgNQARgTAfAAIASAAQAzAAAogSQAsgVAIghIAXhbIA7grIAEAHQgRBEAAAcQAAAxAbAUQAoAiBAAAIAOAAIAABsg");
	this.shape_3.setTransform(70.475,-270.15);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("Am/FqQg4glghg4Qghg9gBhKQAAhuAyhbIAhAPQgYBJAAA0QABA6AeAyQAcAwAzAeQBbA2CwAAQCaAACZglIgGgMQgSgegHgiQgGgZABgmQAAh0BLhQQAhgiAjgWQAjgWAYAAQAWAAAbAaQAZAZAYAqQAgA+AAA5QAAA2gPAzQgNAqgbAvQA2APBLAAIAbAAIAABsIgZAAQhCAAgxgIQg7gKhMgbQheAjiEAWQh8AWhpAAQi5AAhmhAgADjAhQgoAsgMAyQAKAnAbAdQAgAgAzAPQAsgKAogiQArgjAAgaQAAgjgTgoQgnhKgtAAQgtAAgvAtgADKlTQAqg5AcgdQAvAiA0A3QgeAxgnAiQgYgYhMg+g");
	this.shape_4.setTransform(-2.4,-310.375);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("AiFE3QAegrAjglQAuAkAyA2QgiAxgdAcQgygvgwgogAAcEtQAigwAfggQArAgA2A4QgjAzgdAbQgqgpg4gtgAiEBAQgeAAgPgUQgMgPAAgUQAAgUAMgNQAPgTAeAAIAOAAQB5AAAsgPQAxgSgBgTQAAgbgZg7QgSgqgphOQAfg5AfgnIAGAAQAhA9AWA+QAbBMAAA5QAABQg6BLQgcAcgyAKQgyAMhhAAg");
	this.shape_5.setTransform(125.4,-105.825);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#000000").s().p("AHEDcQh7AAh+geQhdAehnAAQiqAAhBhXIgCAAQg6BXh0AAIgKAAQggAAgPgUQgMgPAAgUQAAgVAMgNQARgTAeAAIASAAQA4AAAkgSQAmgTAJgjIAUhfQAUgTAkgZIAFAFQgOAsAAAjQAAAhAKAUQALAWAbARQArhEAhgnQAvg7AwgsQAvgpAngUQAygZAzAAQBWAAA2A4QAzA0AABNQAAA8gsBWIBvAAIAABsgAAqg3QhBAyhKBkQA0ARBlAAQA8AABBgMQA5gKAjgPQBGgdAAghQgJg1gtgkQgugjg5AAQhHAAhJA4g");
	this.shape_6.setTransform(64.725,-121.425);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#000000").s().p("ADIEyQiHAAgnhWIgDAAQgUApgtAXQgsAWg5AAIgPAAQgeAAgQgUQgOgPAAgUQAAgVAOgNQAQgTAeAAIASAAQAzAAAogSQAsgVAIghIAZhbIA5gqIAGAHQgTBDAAAcQAAAxAbAVQAqAhA+AAIAQAAIAABsgAg+jdQAzhAAPgUQAvAhA2A4QgeAxgmAgIhjhWg");
	this.shape_7.setTransform(1.35,-130.025);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#000000").s().p("AjaF+QhvhUAAiaQAAhpBJhcQA5hLBphCQgWgPgdgfIgzg0IgcgbQgRgOgKAAQgJAAgiAKIgDgGIAkhbIAmgHQCBgdBfAAQCTAABcAnIgUBeIiiCLIAAADQBVAuB0AAIAxAAIAABsIgnAAQhIAAhQgeQhKgdg/gxIgFAAQh2A9g9A5QhEA/AABAQAABrBpBCQBqBBCrABQB3gBBegZIAHAPQhWA/g4AfQgsAZhjAAQijAAhkhLgAigliIAAAEIA+A1IBVBIIADAAIBVg2QAxghAjgiIAAgFQhZgUhGAAQhUAAhMARg");
	this.shape_8.setTransform(-45.375,-96.6);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#000000").s().p("AghGqQAJg3AAhwIAAhSQAAjCgflFQAngzArgnIAHADQAWDhAAFsQAABZgGAxQgBAggTAgQgPAdgmAqg");
	this.shape_9.setTransform(138.825,90.5);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#000000").s().p("AhnGvQghAAgPgUQgMgPAAgUQAAgVAMgNQARgTAfAAIASAAQAzAAApgWQAugZgBhCQgDiugWkCIgFg4QgDgfgBgSQABgdAZgbQAWgbAXgUIAHAFQgDBMBGBzQgXAWgcAWIAGCRQAEBYAAA4QAACMgiBFQgPAlgPAUQgTAbgbAOQgyAZg2AAg");
	this.shape_10.setTransform(104.55,88.625);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#000000").s().p("ADGEyQiFAAgnhWIgDAAQgVApgsAXQgsAWg6AAIgOAAQghAAgNgUQgOgPAAgUQAAgVAOgNQAPgTAfAAIASAAQAzAAAogSQAsgVAIghIAYhbIA6gqIAFAHQgTBDAAAcQAAAxAbAVQApAhBAAAIAQAAIAABsgAg/jdQApg2AageQAyAlAzA0QgdAugqAjIhhhWg");
	this.shape_11.setTransform(72.25,101.125);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#000000").s().p("Ag2DsQAqg4AZgfQAyAlAzA2QgfAygnAfQgegchEg5gADIgGQiHAAgnhXIgDAAQgVApgsAXQgsAXg4AAIgQAAQgfgBgPgTQgOgQAAgUQAAgUAOgOQAPgSAfAAIASAAQA0AAAngTQAsgUAJgiIAXhbIA6grIAFAIQgTBBAAAeQAAAxAbAVQArAhA+ABIAQAAIAABsg");
	this.shape_12.setTransform(34.45,132.5);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#000000").s().p("ABoGwQgyAAgigMQgggKgagbQgjgjgLg2QgGgngBhpQAAjNgVkpQAyg3AdgYIAFAEQAIB7AECsQABBmABDPIAAAxQAABCA9AXQAZAJAdAAIAMAAIAABsg");
	this.shape_13.setTransform(7.2,88.55);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#000000").s().p("AlPEsQh2hMAAiSQAAhtAxhdIAiAOQgYBGAAA5QAAB4BuA+QBiA4CpAAQCEAACagkQBFgRAogQQAJgEAAgHQAAgrhTihQAeg4AggpIAEAAQAjA9AUA/QAdBLAAA5QAAAqgNAlQgJAYgWAlQg7AjiFAfQiPAgh2AAQi5AAhrhEgAitkUQAdgoAlgnQAsAjAyA2QghAzgdAbQg3g2grgigAgNkeQAggqAjgnQAqAiA0A5QghAzgdAZQg0gxgvglg");
	this.shape_14.setTransform(-63.7,98.175);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#000000").s().p("Aj/GGQggAAgPgUQgMgQAAgUQAAgUAMgOQARgSAeAAIA1AAQA+AAA9gRIAAgFQhihAAAhkQAAgxAlg8QAegyArgfQAvgeAzAAQA6AAAxAkQAtAjAiA/IgPARQgigbgkgNQghgLgwAAQg9AAgvAXQgsAVAAAYQAABABIA4QAYASAdAOQAdANATAAQAqAABAgRQAngLBeghIAEAGIgsBmQhJAbhWAWQhgAagpANQhHAYgiAIQg3AOgsAAgAh9kvQAqg5AbgdQAwAiAzA4QgdAvgnAiQgfgbhFg6g");
	this.shape_15.setTransform(110.025,320.875);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#000000").s().p("AEJG0Qg8AAgpgcQgvgigVhKIgGAAQgKAygxAfQheA3hJAAQhIAAgkgoQglgpAAhKIABg+IAhgCQAGBvBvAAQBBAABHgqQAYgNAPgRQAPgRAAgPQAAgngShVQgQg8gih+QAshFANgRIAHADQAlCOArDlQAKA8AlAiQAjAgAyAAIAOAAIAABsgAhgldQAyhCATgUQAwAlAzA0QgdAxgpAiQgdgdhFg5g");
	this.shape_16.setTransform(56.2,316.225);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#000000").s().p("AgiGqQAKg4AAhvIAAhTQAAjJgfk+QAigtAugsIAJAEQAWDnAAFkQAABTgHA4QgCAggQAgQgQAcglArg");
	this.shape_17.setTransform(5.975,318.6);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#000000").s().p("AAOGeQgfAAgUgUQgUgWAAgiQAAgeAUgUQAWgYAdAAQAdAAAWAYQAWAUAAAeQAAAigWAWQgUAUgdAAgAgdCEQAdgZALgSQANgYAAgbQAAglg1grIhUg9QgigbgPgZQgNgZAAgiQAAhOBAg9QA+g8BOAAQAWAAAgAKQAnAPAbAWQAPANAGALQAGAKAAANQAAAWgWAUQgSATgPAAQgagTgZgQQgxgmgwAAQgiAAgSARQgTARAAAfQAAAcAuApQASAPA+AsQA7AsAXAgQAYAeAAAhQAAA0g0AxQgqAqgvARg");
	this.shape_18.setTransform(-223.625,319.775);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-241.2,-361.9,385.6,723.8);


(lib.kjsbkjbkjsbgksjgsg = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFF00").s().p("AOcCbQAAgNgJgeIgSg3QgDgMgBgJQAAgMAGgNQAGgQAKgHQgCgQgBgIQAAgGAEgHQADgGADgEQAJgHAJgBQANAAALAJQARAOALAWQACAFAAAHQABAIgHALQgfgFgUAAQgNAAgKAFQgHAEAAAFQAAAMAIAbIAPA3QADAJAAAHQAAALgFARgAO+gRIAQADIAAgCQgJgOgIgFQgKgJgMAAQgFAAgHACIABAJQgCALgDAHQALgDAPAAIANABgA2NCAQAHgKAHgIQAKAIAMAMQgIALgHAGIgVgTgA1pB+QAHgLAHgHQAKAHAMAMQgIAMgHAGQgLgMgKgHgAvUBaIAOgTQAMAJALALQgGALgKAHIgVgTgAPpBXIADgGQANAHAOAAQAbAAAZgaQAHgIAEgFQAEgHACgGIgJAAQgdAAgOgJQgOgKAAgSQAAgRAKgNQAFgIAHgFQAIgFAIAAQANAAAMARQAMASADAaIAVAAQAKAAALgFQAFgDACgEQACgGAAgJIgBg3IgEg6IgBgKIARgQIABAAQACAeABAmIABBOQAAAIAFAFQAIAHAOAAIAKAAIAYgBQALgCAOgGIAAgBIgNgKIgNgNQgIgIgFABIgGAAIAAgBIAHgWIAGAAQAbgHAXAAQAfAAAXAKIgGAUIghAdIAAABQATAKAYAAIALAAQALAAAJgFQAKgFAAgOQAAgpgFg3IgBgNIAAgLQgBgGAGgGQADgFAHgFIACABQgBAQAPAaIgLAKIABAgIABAgQAAAggHAOQgEAIgDAEQgEAHgGACQgLAGgMAAIgJAAQgQAAgQgGQgQgFgOgLIAAAAQgRAMgRAFQgOAFgRAAIgKAAQgcAAgIgTIgBAAQgFAIgJAFQgKAGgMAAIgTAAQgBAJgEAKQgDAKgGAJQgKAPgOAJQgMAIgJAAQgXAAgegTgARMAMQgEgPgJgLQgKgLgLAAQgHABgGAFQgIAGABAFQgBAMAVAGQAHACAJAAIASAAIAAAAgAThgjIAAABIALAKIAXATIABAAQAVgOANgOIAAgBQgUgEgPAAQgQAAgSADgApzBQQgNgPAAgaQAAgOAEgPQADgLAHgLIAHAEQgJASAAAPQAAAWANAMQANALATAAQASAAARgKQARgMAEgOQgBgOgGgMIgMgYQAEgKAIgKIABAAQAGALAGARIAEAJQAEAHAHAAQAGAAAHgFQAHgDADgKIAFgSIALgGIABAAQgCAJAAAKQAAAKAGAFQAGAFAIAAQAEAAADgDQACgCAAgCQABgLgHgUQALgMAGgGIABABQAEAUAAAOQAAALgGANQgEAJgGAFQgIAHgIgBQgHAAgGgDQgHgEgGgHQgMARgTAAIgFAAQgBARgFAMQgIAPgRALQgTALgTAAQgbAAgOgRgA2MBVQgLgFgJgHQgTgVAAgdQAAgPAEgPQADgMAHgPIAHACQgIAXgBAQQAAAUALAQQASAWAZgBQAfABAXgOQASgMAFgHQAAgFgTgFQgRgEgXgBIgBgCIAJgTQAPgCAIgDQAHgDAEgFQgFgTgPgcIAOgVIABAAQASAkAAASQAAAQgKAPQAQAEAFAGQAFAFAAANQAAAKgIAPQgUAUgXAJQgUAJgUgBQgNABgMgGgAuOAsIgWgGIAAgCQA4gHAbgRQAAgFgGgKIgPgWIgTgcIgVggIgOgWQgEgIAAgEQAAgDADgGIAFgJIABAAQAIAJAWAXIgGALIAZAmIAUAgQAHAOABASIABAAQAPgKAAgXQAAgagFgxIgCgPIgBgPQAAgIAFgFIALgLIABABIAAADQAAAIAEAKQADAIAIAMQgHAGgFADIABBDQAAARgFATQgFALgEAHQgFAHgHAGQgKAHgMAFQgNADgMAAQgLABgNgDgADjAdQgNgIgGgMQgIgNAAgQQAAgYALgVIAHADQgFAQAAAMQAAANAHALQAGAKALAHQAMAGAPADQAOACATAAQAjAAAhgIIgBgCQgEgHgBgHIgBgNQAAgbAQgRQAIgIAHgFQAIgEAFAAQAFAAAGAFQAGAFAFAKQAHAOAAAMQAAAMgEAMQgCAKgHAJQAMADASAAIAKAAQAMAAAIgEQAJgEABgHIAFgWIANgJIAAABQgCALAAAGQgBAIADAEQACAFAGADIARgXQAKgNALgKQALgIAIgFQALgGAMAAQATAAAMAMQALAMAAARQAAAOgKASIAdAAQALAAAKgFQAFgDACgEQACgGABgJIgCg3IgEg6IAAgKIAQgQIABAAQADAeABAmIABBOQgBAIAGAFQAHAHAPAAIAHAAQAKAAAKgFQAKgFAAgOQAAgngGg5IgBgNIAAgLQAAgGAGgGQADgFAHgFIABABQAAAQAPAaIgMAKIACAgIABAgQAAAggIAOQgDAIgEAEQgEAHgGACQgLAGgMAAIgGAAQgcAAgJgTIAAAAQgGAIgIAFQgKAGgMAAIgIAAQgcAAgcgHIgTAFQgLACgNAAQgnAAgOgTIAAAAQgIAKgLAFQgJAEgLAAIgIAAQgOAAgLgCQgNgCgSgGQgUAIgdAFQgcAEgYABQgpgBgXgOgAIrgZQgOAMgRAWQAMADAXAAQANAAAOgCQANgDAHgDQAQgGAAgHQgCgMgKgIQgLgIgMAAQgQAAgQAMgAF6grQgKAKgCALQACAJAGAGQAHAHALADQAKgDAKgGQAJgIAAgFQAAgJgFgIQgIgRgKAAQgKAAgKAKgAWgAnQABgMAAgZIAAgSQAAgrgGhIQAJgLAJgJIACABQAFAxAABSQAAATgBAKQgBAIgEAHQgEAGgIAJgABEAnQADgNAAgYIAAgSQAAgrgHhIQAJgLAJgJIABABQAFAyABBRQAAATgCAKQAAAIgEAHQgEAGgIAJgAsCAnQACgNAAgYIAAgSQAAgrgGhIQAHgKALgKIABABQAFAyAABRQAAATgCAKQAAAIgDAHQgEAGgJAJgAz1AnQACgNAAgYIAAgSQgBgrgGhIQAIgKAKgKIABABQAGAyAABRQgBATgBAKQAAAIgEAHQgDAGgJAJgAl8AdQgKgKAAgTIABgOIAHAAQAAAOAHAGQAHAIARAAQAKAAAKgDQAKgDAKgGQAEgCAAgBQAAgIgFgJQgFgKgIgJQgHgIgLgIQgKgHgKgFQgFgDAAgEQAAgGAJgPIABAAQANAHALAJQAMALAJAMQASAWAAAWQAAAPgIAQQgcARgYAAQgQAAgJgJgAgbAkQgQAAgKgFQgIgEgFgJIgBAAQgPASgQAAQgRAAgDgQIgCAAQgGAIgHADQgJAFgJAAQgRAAgBgQIgBAAQgOAQgaAAIgFAAQgLAAgHgCQgIgDgGgFQgIgJgCgMQgBgHgBgYQAAgsgEhDQALgNAGgFIACABQABAbABAmIABBGIAAAKQgBAOAOAFQAGACAHAAIAJAAQANAAAJgEQAKgEAGgIIAKgOIAOgGIABABIgIAQQgEAHAAADQAAAEADADQADACAEAAQAJAAAHgFIAHgHIAFgJIAEgLIAPgGIABAAIgHARIgBAKQAAAEACAEQAEADAEAAQAHAAAGgEQAEgDADgEIAEgKIADgPIAPgJIABAAQgFAQAAAKQAAAJAIAGQAJAEAOAAIAIAAQALAAAIgFQALgFgBgOQgBgpgEg3IgCgNIAAgLQAAgGAGgGIAKgKIABABQAAAQAPAaIgLAKIABAgIABAgQAAAggIAOIgGAMQgFAHgGACQgKAGgLAAgAvwAkQgOAAgKgEQgKgFgFgKIAAAAQgEAJgLAFQgJAFgNAAIgHAAQgNAAgKgHQgKgHgFgQIgBAAQgDALgKAHQgVAMgRAAQgPAAgJgJQgIgJAAgRIAAgMIAIgBQABAYAZAAQAHAAAIgCQAIgDAHgEQAFgDAEgDQADgEAAgDQABgIgFgTIgLgqIAGgKIAHgJIABAAQAJAkAJAvQADANAHAHQAIAHALAAIAHAAQAMAAAJgEQAKgEACgHIAFgVIANgJIABABQgFAPABAIQgBAJAHAEQAJAIAOAAIAHAAQAaAAAKgDQALgEAAgFQgBgEgFgNIgNgbQAHgOAHgHIABAAQAHANAGAOQAFAQAAANQAAAJgDAJQgDAIgGAIQgHAGgLADQgLACgWAAgAw9hNIAPgSQAKAJALAMQgIALgGAFIgWgTgAwZhPIAPgSQAKAIALAMQgIALgGAGIgWgTgA1ehfIAFgHIADgEIAFgCIAAgBQgHgCgEgEQgDgFAAgFQAAgHAIgKQAMgKAKAAQAGAAADACQAEADAAAEQAAADgDAEIgEAFIAAAAQgDgHgDAAIgFgBQgGABgDACQgFABAAADQABAGAIADQAIADAKAAIATgBIAAAAIgIANQgaAFgWAJgAF0h+IAPgTQAMAJAKALQgGALgJAHIgWgTg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-146,-15.6,292,31.2);


(lib.Path_3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(0,0,0,0.698)","rgba(0,0,0,0.325)","rgba(0,0,0,0)"],[0,0.141,1],-8,18.3,10.5,-37.9).s().p("Eg2sgFGMBtZAADIkyKKg");
	this.shape.setTransform(350.125,32.675);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Path_3, new cjs.Rectangle(0,0,700.3,65.4), null);


(lib.Path = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(0,0,0,0.698)","rgba(0,0,0,0.325)","rgba(0,0,0,0)"],[0,0.141,1],-8,18.3,10.5,-37.9).s().p("Eg2sgFGMBtZAADIkyKKg");
	this.shape.setTransform(350.125,32.675);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Path, new cjs.Rectangle(0,0,700.3,65.4), null);


(lib.ZapfDingbats_129 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("ABPAtIiEAAIAAhZICEAAIAAg1IB0BhIh0BigAhqAtIAAhZIAnAAIAABZgAiVAtIAAhZIAYAAIAABZgAjDAtIAAhZIANAAIAABZg");
	this.shape.setTransform(21.35,-17.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(1.8,-27.5,39.1,19.6);


(lib.Verdana_Bold_y = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AhdDAIAshpIhtkWIBeAAIBDC2IBAi2IBcAAIicF/g");
	this.shape.setTransform(16.675,-8.875);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0.8,-28,31.8,38.3);


(lib.Verdana_Bold_x = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AA8CMIg8hUIg9BUIhnAAIBviMIhtiLIBpAAIA6BSIA7hSIBoAAIhuCKIBvCNg");
	this.shape.setTransform(17.125,-14.025);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0.7,-28,32.9,28);


(lib.Verdana_Bold_v = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgyCMIhskXIBfAAIBBDAIBAjAIBdAAIhtEXg");
	this.shape.setTransform(16.65,-14.025);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0.8,-28,31.8,28);


(lib.Verdana_Bold_u = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AhzB1QgZgaAAg1IAAi1IBbAAIAACLQAAAUABAOQABAOAFAKQAFAJAKAEIAbAEIAYgEQAOgEANgIIAAjGIBaAAIAAEXIhaAAIAAgfQgZATgVAKQgTAKgeAAQguAAgZgbg");
	this.shape.setTransform(18.15,-13.625);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(4.1,-28,28.199999999999996,28.8);


(lib.Verdana_Bold_t = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgqCiQgagVAAg0IAAiCIglAAIAAg9IAlAAIAAhQIBZAAIAABQIBVAAIAAA9IhVAAIAABjIAAAZQABALAEAJQADAJAJAFQAJAFARAAIASgDQAMgDAEgCIAIAAIAAA9IgfAGIgoACQg0AAgZgVg");
	this.shape.setTransform(11.65,-17.775);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(1.1,-36.1,21.099999999999998,36.7);


(lib.Verdana_Bold_s = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AhRCNQgfgHgSgIIAAhKIAIAAIAQAKQAIAGARAGIAfAKIAmAEQAaAAANgGQAMgGAAgLQAAgKgHgFQgIgFgVgEIgagFIgfgGQgmgKgTgUQgSgVAAggQAAgoAmgbQAngbBBAAIA9AGIAtAOIAABHIgIAAQgUgOgagIQgZgJgbAAQgUAAgPAGQgPAGAAALQAAAKAHAFQAGAFAYAGIAeAFIAgAHQAjAJARATQARAUAAAdQAAAsgnAbQgnAahCAAg");
	this.shape.setTransform(15.525,-14.025);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(2.4,-28.8,26.3,29.6);


(lib.Verdana_Bold_r = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AhlCNIAAkYIBaAAIAAApQAdgZAWgIIApgJIAKAAIALABIAABWIgIAAIgTgDIgVgBIgiACIgfAJIAAC7g");
	this.shape.setTransform(14.425,-14.075);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(4.3,-28.1,20.3,28.1);


(lib.Verdana_Bold_p = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AiSDEIAAl/IBaAAIAAAdQAWgQAVgKQAVgLAcAAQA0AAAeAnQAdAmAABEQAAAigLAcQgLAcgRATQgSATgXAKQgXAKgZAAIgogFQgRgFgSgJIAAB1gAgeh7IgaALIAACNIAUAEIAUABQAjAAASgVQARgUAAgqQAAgpgOgSQgOgTgeAAg");
	this.shape.setTransform(18.9,-9.275);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(4.3,-28.8,29.3,39.1);


(lib.Verdana_Bold_o = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AhwBtQgpgoAAhFQAAhFApgnQApgoBHAAQBKAAAoAoQAoAoAABEQAABFgoAoQgpAohJAAQhIAAgogogAgWhSQgKAEgJAKQgJAKgEARQgFARAAAZQAAAXAEARQAEAQAIALQAIAJAMAFQALAEANAAIAXgEQALgEAIgKQAJgKAEgPQAFgQAAgaQAAgYgFgRQgEgRgIgKQgIgKgMgEIgYgEg");
	this.shape.setTransform(17.575,-14.025);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(2.2,-28.9,30.8,29.799999999999997);


(lib.Verdana_Bold_n = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AAyCQIAAiLIgBghQgCgRgEgIIgOgNIgbgEIgYAEIgcAMIAADGIhaAAIAAkXIBaAAIAAAfQAYgTAXgKQAVgKAaAAQAuAAAZAaQAaAbAAA1IAAC1g");
	this.shape.setTransform(18.35,-14.425);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(4.3,-28.8,28.2,28.8);


(lib.Verdana_Bold_m = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("ACLCQIAAiMIgBgiQgBgOgEgJQgEgJgKgEIgagEIgVAEQgMADgPAJIAADGIhZAAIAAiMIgBgiQgCgOgEgJQgEgJgKgEIgZgEQgOAAgMAFIgXALIAADGIhaAAIAAkXIBaAAIAAAfQAYgTAVgKQAVgKAaAAQAcAAAUAMQAWANAMAYQAbgXAZgNQAagNAYAAQAtAAAYAbQAYAbgBA0IAAC1g");
	this.shape.setTransform(27.2,-14.425);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(4.3,-28.8,45.900000000000006,28.8);


(lib.Verdana_Bold_L = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AiFC6IAAlzIBgAAIAAErICrAAIAABIg");
	this.shape.setTransform(18.175,-18.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(4.8,-37.2,26.8,37.2);


(lib.Verdana_Bold_k = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AAsDDIhOh7IgYAeIAABdIhaAAIAAmEIBaAAIAADnIBgh7IBoAAIhlB4IBsCgg");
	this.shape.setTransform(19.15,-19.45);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(4.3,-38.9,29.8,38.9);


(lib.Verdana_Bold_i = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgsDDIAAkYIBZAAIAAEYgAgvh9IAAhEIBfAAIAABEg");
	this.shape.setTransform(8.75,-19.45);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(4,-38.9,9.5,38.9);


(lib.Verdana_Bold_h = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AAyDDIAAiLIgBgiQgCgRgEgIIgOgNIgbgEIgYAEIgcANIAADGIhaAAIAAmEIBaAAIAACLQAYgTAXgKQAVgKAaAAQAuAAAZAbQAaAaAAA0IAAC3g");
	this.shape.setTransform(18.35,-19.45);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(4.3,-38.9,28.2,38.9);


(lib.Verdana_Bold_g = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AhCDCIgygJIAAhGIAMAAIAoAMIArAFIAngEQAQgFAIgJQAHgIAEgMQAEgNAAgRIAAgFQgRANgTAIQgUAHgXAAQg8AAgfgjQghgkAAhHQAAgjAKgZQAKgZASgTQARgSAYgJQAXgKAaAAIApAFQASAGAPAJIAEgMIBXAAIAAD3QAAAogMAbQgLAbgUAPQgUAPgdAHIhAAHgAgjhuQgSAUAAAlQAAAoAQAPQAPAQAcAAIAbgEIAYgLIAAh+IgUgFIgUgCQgiAAgSAUg");
	this.shape.setTransform(16.9,-9.125);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(2.3,-28.8,29.3,39.4);


(lib.Verdana_Bold_f = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AhDDEIAAjbIgnAAIAAg9IAnAAIAAgIQAAgzAbgaQAbgaA3AAIAkACIAdADIAABAIgHAAIgPgEIgVgCQgbAAgJAJQgJAKAAAbIAAACIBFAAIAAA9IhCAAIAADbg");
	this.shape.setTransform(11.775,-19.575);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(1.1,-39.1,21.4,39.1);


(lib.Verdana_Bold_e = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AhnBuQgtgmAAhGQAAhEArgoQArgqBJAAQBFABAiAiQAjAjgBBBIAAAfIjMAAQABAhAYARQAXARAsAAQAdAAAagKQAbgKAQgMIAKAAIAABJQgfAMgbAFIg8AFQhTAAgugmgAgmhOQgQAOgCAeIBzAAQgBgcgNgPQgNgOgcAAQgZAAgRANg");
	this.shape.setTransform(17.05,-14.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(2.2,-28.9,29.7,29.7);


(lib.Verdana_Bold_d = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AhzCfQgegngBhDQABglAKgaQAKgbASgVQASgSAYgLQAYgKAYAAIApAGIAhANIAAh3IBaAAIAAGEIhaAAIAAgdQgXASgVAKQgTAJgaAAQg0AAgfgogAgjgJQgSAVAAAoQAAApAPASQAOATAeAAIAbgEQANgGALgHIAAiJIgVgGIgTgBQgiAAgSAWg");
	this.shape.setTransform(16.9,-19.05);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(2.3,-38.9,29.3,39.699999999999996);


(lib.Verdana_Bold_c = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgeCMQgfgKgWgRQgXgTgMgbQgMgdAAgkQAAgnANgdQANgcAYgSQAWgTAegHIA9gJIA1AHQAYAGAVAJIAABNIgNAAIgMgKIgSgMIgXgJIgcgEQgkAAgTAYQgTAWAAAnQAAAoAUAVQATAVAkAAIAfgEIAWgJIAPgLIAMgKIANAAIAABMQgVALgXAFIgzAGQgkAAgegIg");
	this.shape.setTransform(15.325,-14.05);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(2.2,-28.8,26.3,29.6);


(lib.Verdana_Bold_b = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgWDAQgSgFgQgJIgDAOIhXAAIAAmEIBaAAIAACJQAWgQAVgKQAVgLAcAAQA1AAAdAnQAcAmABBDQAABCglAqQgkApg3AAgAgegYIgaALIAACMIATAFIAVABQAjAAASgVQARgVAAgqQAAglgNgTQgNgVggAAg");
	this.shape.setTransform(18.9,-19.175);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(4.3,-38.9,29.3,39.5);


(lib.Verdana_Bold_a = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AhwB7QgbgZAAgmQAAgfAOgTQANgTAagLQAZgLAlgFIBLgHIAAgCQAAgXgTgIQgTgKgkABQgWgBgZAJIgkALIgJAAIAAhDIAvgJIBAgFQBMAAAiAYQAiAXAAAzIAAC+IhZAAIAAgeIgSANQgLAIgJAFIgbAJIgfACQgoAAgbgZgAALANIgfAGQgNAEgHAJQgIAHAAAOQAAAIACAGQABAGAGAEQAGAFAIADIAZACQANAAAOgFIAYgOIAAg7g");
	this.shape.setTransform(16.175,-14.05);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(2.2,-28.8,28,29.6);


(lib.Verdana_Bold_2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AiRC+IAAg+QAigYAhgbIA2gvQAdgdANgVQANgWAAgVQgBgagQgNQgPgOgfAAQgXAAgZAJQgZAKgXAOIgIAAIAAhSIA1gQQAigIAkAAQBEAAAlAeQAlAdAAA2QAAAjgRAgQgTAfgjAhIguAnIggAZICmAAIAABHg");
	this.shape.setTransform(19.25,-18.975);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(4.7,-37.9,29.2,37.9);


(lib.Verdana_Bold_ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AguAxIAAhhIBdAAIAABhg");
	this.shape.setTransform(9.275,-4.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(4.6,-9.8,9.4,9.8);


(lib.Verdana_Bold__1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AheAkIAAhHIC+AAIAABHg");
	this.shape.setTransform(12.3,-16.55);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(2.8,-20.1,19.099999999999998,7.200000000000001);


(lib.Verdana_Bold__2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AhIBfIAxi9IBgAAIhZC9g");
	this.shape.setTransform(8.175,-0.275);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0.9,-9.8,14.6,19.1);


(lib.shape142 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#EBF0CA","#6BA339"],[0,1],-170.1,6.6,0,-170.1,6.6,418).s().p("AoeRIQhyAAiAgUQh5gUiOgpIhkgUQhHgUgjgGIjAg2IjAg8QhcgihPgoQhVgohHgvQhHg1g5g8Qg5hDgqhRQgrhQgchdQgkiAAVhxQAWhqBHhXQBAhRBqhCQBkhDCOg9QByguCjg2QBAgUBVgUICdgvICVgoICcgvICWgoICOgvQCAgvBjghIDdhKIDNg1QBqgbBkgNQBjgUBkgHIDVgNQByAAByAGID4AUICPAOIBHAAIBAAGIBHAHIBAAHIB4ANIB5AbQBAAUAyAUQA5AbA5AoQAxAhAyA2QBkBeAjBxQAdBlgdBrQgVBrhOBxQhHBlhyBqQhrBkiHBeQiABdiVBXQiOBXiVBKQiHBDiHA8Qh5AvgdANQhOAihAAUQiVBDhrAoQiAAvhqAhQh5AihjAUQhxAahrAHQhMAJhLAAQgmAAgmgCg");
	this.shape.setTransform(193.7222,-1014.7917);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-34.8,-1124.6,457.1,219.5999999999999);


(lib.shape141 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#EBF0CA").s().p("ABmRBQiUgGiOgbQiWgUiOgoQiOgviHg2QiHg8h5hJQh5hRhjhXQhrhWhHhlQhOhrgyhrQgyh4gHh4QgOiGAdh/QAjiFBAhyQBAhyBchXQBdhQB5hDQBxg8CHgvQCAgoCWgUQCOgUCcAAIEqANQCVAUCVAiQCAAaCAAvQCHAoByA2QCAA1BqBDQBrBDBcBQQBdBRBHBXQBHBdAyBlQAqBrAWBrQAOB3gOB5QgWCFgxB5Qg5BrhWBdQhOBXhxBKQhrBDiAA1QiAAviOAiQiOAaiVAOQheAIhhAAQgyAAgzgCg");
	this.shape.setTransform(844.9444,-834.8555);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer 2
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#FFFFFF").ss(20,1,1).p("EAEKivxQKxCtKrDXQKxDWKjD+QKrD+KcEgQKcEmKHFBQKOFPJqFiQJxFpJOGEQJVGLIkGlQIxGtH5HAQIAHHHHHbQHOHoGOH2QGcH8FOIQQFVIYEOIkQEOIrDHI5QDAJGByJMQByJaAcJgQAdJohIJuQhHKCijJ8QirKPkOKJQkcKWmAKdQsVVczcVHQlVFwmVFIQmHE6nHEMQnAEFnqDWQnrDWoVCgQoOCho4BrQoyBrpVA8QpHA8pqAOQpjANqAghQpxgiqHhQQqAhKqOh4QqNh/qHihQqNinqHjJQqOjPp5jxQqHj3pqkZQpxkZpdk7QpjlBpAlcQpGliokmEQoqmEoAmfQoHmlnVnBQnjnGmrnbQmqnil5n2QmAn8k4oRQlHodkAosQkHoyjAo/QjApNh5pSQh5pngqpoQgrp7Arp8QAqqJCAqWQCAqdDdqdQDcqxFAqxQFAq+Gjq/QGyrLIOrGQEOlvFclCQFVkzGckFQGOkFHVjPQHOjJIAiaQIAiTIxhkQIkhlJVg1IJcgoQEygOE4AAQJrAAKOAoQKGAvKkBXQKVBeKqB/QKqCGKxCug");
	this.shape_1.setTransform(445.4186,-147.5811);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.rf(["#FFFFFF","#EBF0CA"],[0,1],-425.4,-361.7,0,-425.4,-361.7,2699.9).s().p("EArlC6ZQpxgiqHhQQqAhKqOh4QqNh/qHihQqNinqHjJQqOjPp5jxQqHj3pqkZQpxkZpdk7QpjlBpAlcQpGliokmEQoqmEoAmfQoHmlnVnBQnjnGmrnbQmqnil5n2QmAn8k4oRQlHodkAosQkHoyjAo/QjApNh5pSQh5pngqpoQgrp7Arp8QAqqJCAqWQCAqdDdqdQDcqxFAqxQFAq+Gjq/QGyrLIOrGQEOlvFclCQFVkzGckFQGOkFHVjPQHOjJIAiaQIAiTIxhkQIkhlJVg1IJcgoQEygOE4AAQJrAAKOAoQKGAvKkBXQKVBeKqB/QKqCGKxCuQKxCtKrDXQKxDWKjD+QKrD+KcEgQKcEmKHFBQKOFPJqFiQJxFpJOGEQJVGLIkGlQIxGtH5HAQIAHHHHHbQHOHoGOH2QGcH8FOIQQFVIYEOIkQEOIrDHI5QDAJGByJMQByJaAcJgQAdJohIJuQhHKCijJ8QirKPkOKJQkcKWmAKdQsVVczcVHQlVFwmVFIQmHE6nHEMQnAEFnqDWQnrDWoVCgQoOCho4BrQoyBrpVA8QpHA8pqAOQivAEiyAAQm6AAnIgYg");
	this.shape_2.setTransform(445.4186,-147.5811);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	// Layer 1
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#BAD07A").s().p("EgyxABkIAAjHMBljAAAIAADHg");
	this.shape_3.setTransform(296.55,229.4);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1012.1,-1352.8,2915.1,2410.5);


(lib.shape137 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#EBF0CA").ss(0.6,1,1).p("AALhbIgRgBIgmACIgKABIgLABIgKABIgLABIgLAAIgKACIgTADIgSAGIgOAIIgLANIgHASIgBATIAFAQIAJANIANAMIAQAMIASAKIAKAFIAJAEIAJAFIAKAFIATAKIATAHIARAGIASADIASACIAUAAIAVgCIAXgDIAVgEIAUgIIATgKIARgNIANgPIAIgRIADgSIgDgSIgGgMIgIgJIgIgHIgKgFIgLgFIgGgCIgGgCIgGgCIgGgCIgNgFIgSgIIgRgGIgQgFIgRgDg");
	this.shape.setTransform(0,0.025);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#FFFBEB","#6BA339"],[0,1],-8.4,-4.6,0,-8.4,-4.6,29).s().p("AANBdIgRgCIgSgDIgSgGIgSgHIgUgKIgJgFIgJgFIgKgEIgJgFIgSgKIgQgMIgOgMIgJgNIgFgQIABgTIAHgSIALgNIAOgIIASgGIAUgDIAKgCIAKAAIALgBIAKgBIALgBIALgBIAmgCIAQABIAQADIAQADIARAFIARAGIASAIIANAFIAGACIAGACIAGACIAFACIALAFIAKAFIAJAHIAHAJIAHAMIADASIgDASIgJARIgMAPIgRANIgTAKIgVAIIgUAEIgYADIgVACg");
	this.shape_1.setTransform(0,0.025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-18.8,-10.2,37.6,20.5);


(lib.shape136 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 3
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#EBF0CA").ss(0.6,1,1).p("AiUhJIAEASIAHASIAJATIAGAJIAFAJIAFAIIAFAJIALATIALAQIAMAPIANANIAOALIAQALIATAKIATALIAUAIIAVAFIAWACIAVgCIATgFIAQgJIANgOIAIgRIABgNIgBgMIgEgLIgFgKIgGgJIgEgFIgEgFIgDgGIgEgFIgIgLIgLgPIgLgPIgLgNIgLgMIgNgMIgNgJIghgUIgIgFIgKgFIgJgGIgJgFIgJgFIgJgFIgSgIIgSgFIgRgBQgJABgHAEQgIAEgIAHQgHAHgEAIIgFAQg");
	this.shape.setTransform(39.675,56.275);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#FFFBEB","#6BA339"],[0,1],-5.1,-7.8,0,-5.1,-7.8,29).s().p("AAxCIIgVgFIgUgIIgTgLIgTgKIgQgLIgOgLIgNgNIgMgPIgLgQIgLgTIgFgJIgFgIIgFgJIgGgJIgJgTIgHgSIgEgSIAAgRIAFgQQAEgIAHgHQAIgHAIgEQAHgEAJgBIARABIASAFIASAIIAJAFIAJAFIAJAFIAJAGIAKAFIAIAFIAhAUIANAJIANAMIALAMIALANIALAPIALAPIAIALIAEAFIADAGIAEAFIAEAFIAGAJIAFAKIAEALIABAMIgBANIgIARIgNAOIgQAJIgTAFIgVACg");
	this.shape_1.setTransform(39.675,56.275);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer 2
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.rf(["#EBF0CA","#BAD07A"],[0,1],-8.8,-5.6,0,-8.8,-5.6,28.1).s().p("AgGBYIgQgEIgRgFIgRgHIgQgIIgQgJIgPgKIgNgMIgMgMIgKgNIgHgMIgFgNIgCgNIABgNIAFgMIAJgMQAJgKAJgEQAJgFALgBIAKgBIAKACIALADIALADIALAEIAMAFIALAFIAGADIAGACIALAGIAMAEIAZAJIARADIAQACIAIABIAIABIAIAAIAHABIAOADQAHADAGADIAKAIIAJANQAGAKgBAKQAAAJgFAKIgOAQIgUANIgYAKIgbAIIgbAFIgZACg");
	this.shape_2.setTransform(69.7521,34.6);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	// Layer 1
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.rf(["#F4F7D4","#98C26B"],[0,1],2.4,-9.6,0,2.4,-9.6,28.5).s().p("AhUCVIgKgGIgJgJIgIgMIgBgKIAFgMIAKgPIAMgSIAQgUIAIgLIAJgLIARgXIARgXIAKgRIAIgRIAIgRIAEgIIADgIIAHgPIAIgOIAIgLIAJgIIAMgIIAMgFIAKgCIAJABIAHADIAGAHIAFAJIADAKIACANIAAAPQgBAQgEATQgEAUgIAUQgHAVgLAYIgUAjQgLARgNAPIgNANIgOANIgNAKIgOAJIgNAHIgOAEIgZACg");
	this.shape_3.setTransform(-73.825,-27.9);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-85.1,-43.1,170.1,114.19999999999999);


(lib.shape135 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#E4E8BB").s().p("AgJBeQgOgBgLgHIgSgQQgIgKgFgNIgHgbQgCgLABgLIADgMIADgLIAFgMIAHgKIAHgLIAIgJIAIgIIAKgHIAJgGIALgEIAJgCIAKAAQALABAJAGQAOAHAJAMQAIAMADAOQAEAOgBAQIgCAOIgDAQIgFAPIgGAPIgIAOIgJALIgKAKIgMAHQgKAFgLAAIgHgBg");
	this.shape.setTransform(166.971,142.925);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(159.6,133.5,14.800000000000011,18.900000000000006);


(lib.shape134 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#EBF0CA","#6BA339"],[0,1],-11.9,0.5,0,-11.9,0.5,29.4).s().p("Ag2BRIgTgFIgHgCIgHgBIgOgFIgNgEIgMgGIgLgGIgJgIIgHgMIgFgNQgDgJACgJIAGgNIAMgLIARgKIAUgHIAKgDIALgDIALgEIALgDIAKgDIAKgEIAQgGIAQgFIANgEIAPgDIAOgCIAPgBIAQABIARABIAKABIAFAAIAFAAIAFABIAEAAIAJABIAIADIAIADIAIAEIAHAHQAHAHADAJQACAHgCAIQgCAIgFAIIgNAPIgRAPIgUANIgUAMIgTAKIgLAEIgKAEIgSAIIgQAGIgPAEIgPADIgQAAg");
	this.shape.setTransform(-17.6781,-64.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-33.7,-72.7,32.1,16.400000000000006);


(lib.shape133 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#DCE3AE").s().p("AgIAWIgGgCIgGgGIgDgHIgBgHIABgGIADgGIAEgEIAFgDIAFgCIAJgBIAJACIAHAFIAFAIIABAGIgCAGIgEAGIgGAGIgHAEIgHACg");
	this.shape.setTransform(307.275,98.025);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(304.8,95.8,5,4.5);


(lib.shape132 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#EBF0CA").s().p("AgHAhIgHgDIgHgGIgEgGIgFgHIgCgIIAAgHIADgIIAEgHIAGgFIAGgFIAHgDIAIgBIAHAAIAIADIAIAFIAEAIIADALIAAAJIgCALIgEAJIgIAHIgKAEIgIAAg");
	this.shape.setTransform(161.4,56.15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(158.2,52.7,6.5,6.899999999999999);


(lib.shape131 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F4F7D4").s().p("AgXAzIgJgDIgIgGIgFgHIgDgJIAAgMIADgOIACgGIACgHIAGgPQAFgIAFgFQAHgGAIgCIAKgBIAKACIAJAFIAIAGIAIAJIAGAIIAEAJIADAJIABAJIgCAJIgFAIIgGAIIgJAHIgJAFIgLAEIgKADIgKABg");
	this.shape.setTransform(235.325,181.15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer 1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#DCE3AE").s().p("AgOAyIgIgBIgIgDIgHgFIgMgMIgIgOIgEgPQAAgHADgIIAHgMQAEgFAFgEIAMgGIAHgCIAHgCIAMgCIAKgBIALABIALADIAKAEIAIAGIAHAIIAGAKIACAHIABAIIgCAHIgDAHIgFAHIgGAHIgIAGIgIAFIgIAFIgJAEIgJACIgJACg");
	this.shape_1.setTransform(279.425,80.025);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(230.4,75.1,55.20000000000002,111.20000000000002);


(lib.shape130 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#DCE3AE").s().p("AgLAjIgHgBQgGgDgFgDIgIgJIgHgJQgFgKAEgKQACgGADgDQADgDAFgDIAEgCIAFgBIAFgCIAGgBIAIgCIAIgBIARACQAIADAGAEIAKANQADAGgBAGIgEAKIgJAJIgMAIIgNAFIgNADg");
	this.shape.setTransform(243.6004,153.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(238.9,149.9,9.5,6.900000000000006);


(lib.shape129 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#DCE3AE").s().p("AgfBLIgLgEIgKgGIgTgTQgIgKgEgMQgEgLAAgMQAAgMAFgNIAKgSIANgNIARgKQAIgEAMgDIAQgDIAHgBIAJAAIAPACIAPAFIAOAGIAMAKIAKAMQAFAGADAIIAEALIAAAMIgCAKIgFALIgHALIgIAKIgKAKIgMAIIgMAHIgNAGIgNAEIgMADIgNABg");
	this.shape.setTransform(250.675,176.125);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(241.9,168.5,17.599999999999994,15.300000000000011);


(lib.shape128 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 2
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFBEB","#D9E2CD"],[0,1],-4.7,-7.9,0,-4.7,-7.9,31.9).s().p("AgWC3IgngJIgkgNQgSgIgPgLQgPgLgMgOQgNgNgIgPQgJgRgFgSQgFgSAAgVQAAgTAEgVQAEgTAIgSQAHgSALgQQALgQANgOIAegZQAPgLASgHIAlgLIAngFIAoAFIAlALQASAHAQALIAdAZIAYAeQALAQAHASIAMAlQAEAVAAATQAAAVgEASIgJAjIgPAcIgVAZIgaATIgfANIgjAJIgnADg");
	this.shape.setTransform(59.025,-1.85);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer 1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#EBF0CA").s().p("AgMBPIgVgEIgTgIIgSgKIgQgNQgHgGgFgHIgJgQQgEgJAAgIQgBgLACgJIAHgSIALgQIAPgKIARgIIAUgFIAVgCIAUABIAVAFIASAFIARAHIARAJIAOALIALANIAJAOIAEAQIAAARIgFATIgKAPIgNAMQgIAFgJAEIgTAGIgUADIgVAAg");
	this.shape_1.setTransform(28.1083,-51.05);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(16.9,-59.2,61.9,75.9);


(lib.shape127 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#EBF0CA").s().p("AgWBeIgWgHQgLgFgJgGIgSgPIgOgRIgLgTIgFgVQgCgKABgKQABgLAEgLIAJgSQAGgIAHgGIAPgLQAHgFAKgDIASgFIAUgCIATABIAVADIASAGIAQAHIAPAJIAOALIALAMIAIAPQAIAQAAARIgCAXIgJAVIgPASIgSAPIgWAKIgXAHIgYACg");
	this.shape.setTransform(206.0583,164.225);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer 2
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E4E8BB").s().p("AALCKIgNgCIgNgFIgOgGIgMgIIgMgKIgMgLIgKgNIgJgNIgIgPIgGgOIgFgQIgDgPIgCgPQAAgLABgKIADgVQACgLADgJIAIgSIALgQQAGgIAIgGIAQgLIAUgHIAagEQALABAMAEQALAEALAHIATAQIARAVIAOAYIAKAZIAGAbIACApQgBAVgGARQgGATgMAOQgNAPgSAKQgNAHgPACg");
	this.shape_1.setTransform(230.4917,167.325);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	// Layer 1
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#EBF0CA").s().p("AgLByQgQgCgNgIQgMgHgJgNQgIgMgGgQQgFgOgDgSIgBgNIABgNIACgOIAFgOIAFgNIAHgNIAIgNIAJgLIAJgKIALgIIALgHIAMgFIAKgDIAGgBIAGAAQANABALAHQAQAJALAOQAJAOAEASQADAQgBAUIgCARIgEATIgNAkQgIATgKAMQgMAOgOAHQgMAGgNAAIgHgBg");
	this.shape_2.setTransform(287.1111,152.8711);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(194.6,141.4,101.00000000000003,39.69999999999999);


(lib.shape126 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(20,1,1).p("AI+pGIBQA9IBLBCIBEBFIA9BKQAdAmAXAoQAYAoATApQATApAOArQAOArAIArQAIAtACAuQACAugFAuQgFAwgMAwQgMAxgTAwQgUAygbAyQg3BmhYBlQgYAcgcAYIg8AsQgfATgjAQQgiAQgmAMQglAMgoAIIhRANIhVAFIhYgBIhZgJIhbgOIhbgWIhbgbIhbgiIhZgnIhWgtIhUgyIhPg3IhLg8IhGhBIhAhGIg4hJIgxhOQgXgogSgqQgTgqgNgrQgOgsgIgrQgJgugDguQgDgwADgvQADgxAJgxQAJgyAQgyQAPg0AXgzQAWg1Aeg0QAeg2Alg1QATgbAZgYQAYgXAdgUQAcgTAhgQIBEgaIBMgTIBQgLIArgDIArgBIBaADIBdAKIBeAQIBgAXIBgAdIBgAjIBfApIBdAuQAuAZArAaQAsAbAqAdg");
	this.shape.setTransform(0.0286,-0.025);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#FFFFFF","#EBF0CA"],[0,1],-29.9,-27,0,-29.9,-27,189.9).s().p("ADEN8IhZgJIhbgOIhbgWIhbgbIhbgiIhZgnIhWgtIhUgyIhPg3IhLg8IhGhBIhAhGIg4hJIgxhOQgXgogSgqQgTgqgNgrQgOgsgIgrQgJgugDguQgDgwADgvQADgxAJgxQAJgyAQgyQAPg0AXgzQAWg1Aeg0QAeg2Alg1QATgbAZgYQAYgXAdgUQAcgTAhgQIBEgaIBMgTIBQgLIArgDIArgBIBaADIBdAKIBeAQIBgAXIBgAdIBgAjIBfApIBdAuQAuAZArAaQAsAbAqAdIBQA9IBLBCIBEBFIA9BKQAdAmAXAoQAYAoATApQATApAOArQAOArAIArQAIAtACAuQACAugFAuQgFAwgMAwQgMAxgTAwQgUAygbAyQg3BmhYBlQgYAcgcAYIg8AsQgfATgjAQQgiAQgmAMQglAMgoAIIhRANIhVAFg");
	this.shape_1.setTransform(0.0286,-0.025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-111.8,-99.3,223.7,198.6);


(lib.shape125 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(4,1,1).p("ACEhKIAeAYIAYAaIARAZQAHAOADANQADANgBANQAAAMgFALQgFAMgIAJQgKAKgNAIQgNAIgSAFIgpAIIgzACIg9gFIgogJQgSgFgSgIQgRgHgPgKQgPgJgOgMIgYgWIgTgZIgOgZIgIgZIgDgZIAEgXIAKgVIARgSQALgIANgGIAggKIAogEIAwADIAxAIIAuAOQAWAIATAKg");
	this.shape.setTransform(-83.1889,-166.325);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#EBF0CA").s().p("AgKCGIgogJQgSgFgSgIQgRgHgPgKQgPgJgOgMIgYgWIgTgZIgOgZIgIgZIgDgZIAEgXIAKgVIARgSQALgIANgGIAggKIAogEIAwADIAxAIIAuAOQAWAIATAKIAkAVIAeAYIAYAaIARAZQAHAOADANQADANgBANQAAAMgFALQgFAMgIAJQgKAKgNAIQgNAIgSAFIgpAIIgzACg");
	this.shape_1.setTransform(-83.1889,-166.325);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer 1
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#FFFFFF").ss(4,1,1).p("ACChoIAdAbIAXAfIAPAhQAFAQABASQABATgFATQgFAUgKATQgMAVgRAUQgKALgMAIQgNAIgPAFQgPAFgRABIgiABIgkgFIgkgJIgkgPIgigTQgQgLgPgMIgagbQgNgOgJgQIgOghIgHgjIADgnQADgUAJgVQAJgVAPgVIATgTIAagMIAfgGIAkAAIAlAFIAmAKIAmAQIAkATg");
	this.shape_2.setTransform(-69.7975,-122.875);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#EBF0CA").s().p("AADCtIgkgJIgkgPIgigTQgQgLgPgMIgagbQgNgOgJgQIgOghIgHgjIADgnQADgUAJgVQAJgVAPgVIATgTIAagMIAfgGIAkAAIAlAFIAmAKIAmAQIAkATIAhAXIAdAbIAXAfIAPAhQAFAQABASQABATgFATQgFAUgKATQgMAVgRAUQgKALgMAIQgNAIgPAFQgPAFgRABIgiABg");
	this.shape_3.setTransform(-69.7975,-122.875);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-106.7,-182.2,59.300000000000004,79.19999999999999);


(lib.shape124 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 4
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(8,1,1).p("AkzjwQAZgTAdgOIA9gWIBCgLQAigCAkABIBGAIIBGAQQAhAIAfAMQAgALAdAPQAeAPAaAQIAxAmQAXAVARAXQASAYAMAaQAMAbAFAeQAFAegCAhQgDAjgMAgQgLAfgUAcQgTAagaAWQgZAUgfARQgPAIgRAHIghANIgjAKIgkAHIgkAFIglABIglAAIgkgCIgpgIIgpgKIgogPQgUgIgTgKQgTgKgSgMIgjgZIgggaIgdgdIgaggIgVghIgRgjIgMgkIgHglQgCgSABgTIAGgnIAMglQAOgiAUgaQATgaAZgVg");
	this.shape.setTransform(-135.6536,-147.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F4F7D4").s().p("AALE1IgkgDIgpgHIgpgLIgogPQgUgJgTgJQgTgLgSgLIgjgYIgggbIgdgdIgaggIgVgiIgRgiIgMgkIgHglQgCgSABgTIAGgmIAMgmQAOgiAUgbQATgZAZgUQAZgUAdgOIA9gVIBCgLQAigEAkACIBGAIIBGAPQAhAJAfALQAgAMAdAOQAeAPAaASIAxAlQAXAVARAXQASAYAMAaQAMAbAFAeQAFAdgCAiQgDAjgMAgQgLAggUAbQgTAZgaAWQgZAVgfARQgPAIgRAHIghAMIgjAKIgkAIIgkAFIglACg");
	this.shape_1.setTransform(-135.6536,-147.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer 3
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#FFFFFF").ss(6,1,1).p("ACOjSIBKAQIBFAWQAhANAcARIAzAmQAYAUAQAZQARAZAKAcIABAXIgDAVIgGARIgKAPQgGAIgIAFIgRAMIgXAKIgaAJIgeAJIgjAIIgoAJIgVAFIgXAFIgwAKIg2ANIg6AOIg+AQIggAHIgkAHIgnAFIgqADIgrAAIgrgDIgrgHQgVgFgTgGQgUgHgRgJIgigWIgcgaIgVgjQgTgngCgzQgBg1AUhEIAFgNIAKgMQAMgMATgLIAsgUIA2gTIBAgOIBHgKIBLgGIBOgBIBOAEg");
	this.shape_2.setTransform(21.3726,-90.3);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#EBF0CA").s().p("AjwDeIgrgHQgVgFgTgGQgUgHgRgJIgigVIgcgbIgVgiQgTgngCgzQgBg2AUhEIAFgMIAKgNQAMgMATgLIAsgUIA2gSIBAgPIBHgKIBLgGIBOgBIBOAEIBNAKIBKAPIBFAXQAhAOAcAQIAzAlQAYAWAQAXQARAZAKAdIABAXIgDAUIgGASIgKAPQgGAIgIAFIgRAMIgXAKIgaAJIgeAJIgjAJIgoAJIgVAEIgXAFIgwAKIg2ANIg6AOIg+ARIggAHIgkAGIgnAFIgqACIgrABg");
	this.shape_3.setTransform(21.3726,-90.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2}]}).wait(1));

	// Layer 2
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#FFFFFF").ss(5,1,1).p("ADmhHQANARAFASQAFATgDAUQgDAVgNAVQgNAXgXAXQgYAZgiAZQgNAIgOAIQgPAHgQAGIgiALIgkAHIgkAEIgmgBIgkgFIgjgLQgRgGgPgJIgcgWQgOgNgKgPQgLgQgHgTQgHgTgEgXQgEgXAAgZIAGg6QAFgfAKgiIAFgNIAJgKIANgJIAPgHIATgGIAUgEIAWgDIAMgBIAGAAIAGAAIA0ACIA2AHIA3ANQAcAHAZAKIAwAXQAWAMASAPQASAPAMAQg");
	this.shape_4.setTransform(-50.2187,-77.05);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#EBF0CA").s().p("Ag+C/IgkgFIgjgKQgRgHgPgJIgcgWQgOgNgKgPQgLgQgHgSQgHgUgEgXQgEgXAAgZIAGg6QAFgfAKgiIAFgMIAJgLIANgJIAPgHIATgGIAUgEIAWgDIAMgBIAGAAIAGAAIA0ACIA2AHIA3AMQAcAJAZAJIAwAXQAWAMASAPQASAPAMAQQANARAFASQAFAUgDATQgDAVgNAVQgNAXgXAYQgYAYgiAZQgNAIgOAIQgPAIgQAFIgiALIgkAHIgkAEg");
	this.shape_5.setTransform(-50.2187,-77.05);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4}]}).wait(1));

	// Layer 1
	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f().s("#FFFFFF").ss(5.3,1,1).p("Ah6jhQAJgEAIgEQARgIAXgFIAXgDIAagBIA1ACIA4AHIA3AMIAzAOIAWAIIAVAIIARAIIAPAIIAaARIAUAUIAQAVIAKAWIAGAXIABAZIgDAZIgIAZIgNAZIgRAaIgVAbIgZAZQgcAagjAZQgkAZgrAWIgdAOIgjAMIgoALIgpAJIgsAGIgtADIgtgBIgrgGIgogLIgjgRIgfgYQgOgOgKgRQgKgRgGgVQgGgWgCgZQgBgaAEgdQAEgeAKgiQAHgaALgVQAJgTANgQIAbgcIAOgLIAPgJIAQgJIAQgIIARgHIARgHQADgBAFgCQAGgCADgCQAKgEAHgDg");
	this.shape_6.setTransform(-110.6704,-78.525);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#EBF0CA").s().p("AibD6IgrgGIgogLIgjgRIgfgYQgOgOgKgRQgKgRgGgVQgGgWgCgZQgBgaAEgdQAEgeAKgiQAHgaALgVQAJgTANgQIAbgcIAOgLIAPgJIAQgJIAQgIIARgHIARgHIAIgDIAJgEIARgHIARgHIARgIQARgIAXgFIAXgDIAagBIA1ACIA4AHIA3AMIAzAOIAWAIIAVAIIARAIIAPAIIAaARIAUAUIAQAVIAKAWIAGAXIABAZIgDAZIgIAZIgNAZIgRAaIgVAbIgZAZQgcAagjAZQgkAZgrAWIgdAOIgjAMIgoALIgpAJIgsAGIgtADg");
	this.shape_7.setTransform(-110.6704,-78.525);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-180,-182.3,250.9,131.5);


(lib.shape119 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(5,1,1).p("AA0oeIAZAKIAXAMIAWARIAVAUIAUAYQATAcAPAkQAQAmAMAxQANAyAIA+QAIBAAEBNIADBHIADBEIABA/IABA6IgBA2IgDAxIgEAsIgIApIgKAjIgNAgIgRAbIgUAWIgZATIgdAOIghAKIgnAGQhPAHg9gtQg6grgphZQhJijgPk/QgDhJACg+QACg7AIgwQAIguAMgkQAMgjARgZQAQgZAVgRQATgQAYgJQAWgIAagDIAagBIANAAIANABIAaADIAaAEg");
	this.shape.setTransform(44.3432,-17.7029);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#EBF0CA").s().p("AhMIIQg6grgphZQhJijgPk/QgDhJACg+QACg7AIgwQAIguAMgkQAMgjARgZQAQgZAVgRQATgQAYgJQAWgIAagDIAagBIANAAIANABIAaADIAaAEIAZAHIAZAKIAXAMIAWARIAVAUIAUAYQATAcAPAkQAQAmAMAxQANAyAIA+QAIBAAEBNIADBHIADBEIABA/IABA6IgBA2IgDAxIgEAsIgIApIgKAjIgNAgIgRAbIgUAWIgZATIgdAOIghAKIgnAGIgVAAQhDAAg0gmg");
	this.shape_1.setTransform(44.3432,-17.7029);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(15.3,-76,58.2,116.7);


(lib.shape118 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(4,1,1).p("AAwjoQAjgBAdABIA7AHQAcAGAYAKQAYAKAUAPQAUAQAOAWQAQAWAJAdQAJAeADAkQAEAigFAeQgEAdgLAYQgLAYgRATQgQATgWAPQgWAOgbALQgZALgfAHIg/ANIhEAIIhEAEIhAgBIg7gJQgcgGgXgKQgZgLgTgQQgVgQgOgVQgPgWgJgcQgJgcgDgjQgDgiAEgeQAEgdALgYQALgYAQgTQARgTAWgPQAVgOAbgLQAagKAfgIIA/gNIBEgIg");
	this.shape.setTransform(29.6373,303.605);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#EBF0CA").s().p("AhwDoIg7gJQgcgGgXgKQgZgLgTgQQgVgQgOgVQgPgWgJgcQgJgcgDgjQgDgiAEgeQAEgdALgYQALgYAQgTQARgTAWgPQAVgOAbgLQAagKAfgIIA/gNIBEgIIBDgEQAjgBAdABIA7AHQAcAGAYAKQAYAKAUAPQAUAQAOAWQAQAWAJAdQAJAeADAkQAEAigFAeQgEAdgLAYQgLAYgRATQgQATgWAPQgWAOgbALQgZALgfAHIg/ANIhEAIIhEAEg");
	this.shape_1.setTransform(29.6373,303.605);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-6.3,278.3,71.89999999999999,50.69999999999999);


(lib.shape117 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FBF9EB").ss(4,1,1).p("AFCBYQgLAYgRATIgmAiQgWAOgbALIg4ASIg/ANIhEAIIhEAEIhAgBIg7gJQgcgGgXgKQgZgLgTgQQgVgQgOgVQgPgWgJgcQgKgcgDgjQgDgiAEgeQAFgdALgYQAKgYARgTQARgTAWgPQAVgOAbgLQAagKAfgIIA/gNIBEgIIBDgEQAjgBAdABIA7AHQAcAGAYAKQAYAKAUAPQAUAQAOAWQAQAWAJAdQAJAeADAkQAEAigFAeQgEAdgLAYg");
	this.shape.setTransform(374.6123,258.605);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FBF9EB").s().p("AhwDoIg7gJQgcgGgXgKQgZgLgTgQQgVgQgOgVQgPgWgJgcQgKgcgDgjQgDgiAEgeQAFgdALgYQAKgYARgTQARgTAWgPQAVgOAbgLQAagKAfgIIA/gNIBEgIIBDgEQAjgBAdABIA7AHQAcAGAYAKQAYAKAUAPQAUAQAOAWQAQAWAJAdQAJAeADAkQAEAigFAeQgEAdgLAYQgLAYgRATIgmAiQgWAOgbALIg4ASIg/ANIhEAIIhEAEg");
	this.shape_1.setTransform(374.6123,258.605);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(338.6,233.3,72,50.69999999999999);


(lib.shape116 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#DCE3AE","#EBF0CA"],[0,1],-0.5,-24.5,0,-0.5,-24.5,58.1).s().p("Ah1DzIg9gIQgfgHgYgLQgagLgVgQQgUgRgQgXQgPgXgLgdQgJgegEglQgDgjAFggQAFgeALgZQALgZASgUQARgUAYgPQAWgPAcgMQAbgLAhgIIBBgOIBIgIIAjgDIASgBIAFAAIACAAIACAAIAFgBIABAAIABAAIABAAIABAAQAkgBAfACIB0AYIB5C9QAEAkgFAfQgFAfgLAZQgLAZgSAUIgpAjQgWAPgcAMIg8ATIhBANIhHAJIhHAEg");
	this.shape.setTransform(-5.85,347.23);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-41.5,322.7,71.3,49.10000000000002);


(lib.shape115 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#DCE3AE").ss(5,1,1).p("AEuiSQAPAWAJAdQAJAeAEAkQADAigFAeQgEAdgLAYQgKAYgSATQgQATgWAPQgWAOgbALIg4ASIg/ANIhEAIIhDAEIhBgBIg6gJQgdgGgXgKIgsgbQgUgQgPgVQgPgWgJgcQgKgcgDgjQgCgiAEgeQAEgdALgYQAKgYARgTQARgTAWgPQAWgOAbgLQAZgKAfgIIA/gNIBEgIIBDgEQAjgBAdABIA7AHQAdAGAXAKQAZAKATAPQAUAQAPAWg");
	this.shape.setTransform(33.9869,359.605);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#DCE3AE").s().p("AhwDoIg6gJQgdgGgXgKIgsgbQgUgQgPgVQgPgWgJgcQgKgcgDgjQgCgiAEgeQAEgdALgYQAKgYARgTQARgTAWgPQAWgOAbgLQAZgKAfgIIA/gNIBEgIIBDgEQAjgBAdABIA7AHQAdAGAXAKQAZAKATAPQAUAQAPAWQAPAWAJAdQAJAeAEAkQADAigFAeQgEAdgLAYQgKAYgSATQgQATgWAPQgWAOgbALIg4ASIg/ANIhEAIIhDAEg");
	this.shape_1.setTransform(33.9869,359.605);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-2.5,333.8,73,51.69999999999999);


(lib.shape114 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#BED48D").ss(5,1,1).p("AjEizQAYgKAdgHIA8gMIBBgIIBAgEQAhgBAcABIA4AHQAbAGAWAJQAXAKASAOQAUAPANAVQAPAVAJAbQAIAdAEAiQADAhgEAcQgFAbgKAXQgKAXgQASQgQASgVAOIguAYQgYAKgeAIIg8AMIhAAHIhAAEIg9gCIg4gHQgbgGgWgKQgYgLgSgOQgTgPgOgVQgPgVgIgaQgJgbgDghQgDggAEgdQAEgbALgXQAKgXAQgSQAQgSAVgOQAUgNAagLg");
	this.shape.setTransform(55.7,396.23);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#BED48D").s().p("AhqDcIg4gHQgbgGgWgKQgXgLgTgOQgTgPgOgVQgOgVgJgaQgJgbgDghQgDggAFgdQADgbALgXQAKgXAQgSQAQgSAVgOQAUgNAagLQAYgKAdgHIA8gMIBBgIIBAgEQAhgBAcABIA3AHQAcAGAWAJQAXAKATAOQASAPAOAVQAPAVAJAbQAIAdAEAiQACAhgDAcQgEAbgLAXQgKAXgRASQgPASgVAOIguAYQgYAKgeAIIg7AMIhBAHIhAAEg");
	this.shape_1.setTransform(55.7,396.23);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(20.9,371.6,69.6,49.299999999999955);


(lib.shape113 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#98C26B").ss(4,1,1).p("Ai6iqQAXgKAcgHIA4gLIA+gIIA9gDQAfgBAbABIA0AHQAaAFAVAJQAWAJASAOQASAOANATQAOAVAIAaQAJAaADAhQACAfgDAbQgEAagKAWQgKAVgPASQgPAQgUAOQgTANgZAKIgzAQIg4AMIg+AHIg9AEIg6gCIg1gHQgZgGgWgJQgWgKgRgOQgSgPgOgTQgNgUgIgZQgJgagDgfQgCgfADgaQAEgbAKgVQAKgWAPgRQAPgRAUgNQATgNAZgKg");
	this.shape.setTransform(420.175,350.78);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#98C26B").s().p("AhlDRIg1gHQgZgGgWgJQgWgKgRgOQgSgPgOgTQgNgUgIgZQgJgagDgfQgCgfADgaQAEgbAKgVQAKgWAPgRQAPgRAUgNQATgNAZgKQAXgKAcgHIA4gLIA+gIIA9gDQAfgBAbABIA0AHQAaAFAVAJQAWAJASAOQASAOANATQAOAVAIAaQAJAaADAhQACAfgDAbQgEAagKAWQgKAVgPASQgPAQgUAOQgTANgZAKIgzAQIg4AMIg+AHIg9AEg");
	this.shape_1.setTransform(420.175,350.78);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(387.5,327.7,65.39999999999998,46.19999999999999);


(lib.shape112 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#7CB55B").ss(5,1,1).p("AkhAaQgDgdAEgaQADgYAKgVQAJgUAPgRQAOgQATgNQASgMAXgJQAWgJAbgHIA2gLIA6gHIA6gEQAdgBAaACIAyAGQAYAFAUAIIAmAWQARAOANASQANAUAIAYQAIAaACAfQADAdgEAaQgDAYgKAVQgJAUgOARIgiAdQgSAMgXAJIgwAQIg2ALIg7AHIg5ADIg3gBIgzgHIgsgOIgmgXQgRgOgNgSQgNgTgIgYQgIgYgCgeg");
	this.shape.setTransform(388.0872,370.43);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#7CB55B").s().p("AhfDHIgzgHIgsgOIgmgXQgRgOgNgSQgNgTgIgYQgIgYgCgeQgDgdAEgaQADgYAKgVQAJgUAPgRQAOgQATgNQASgMAXgJQAWgJAbgHIA2gLIA6gHIA6gEQAdgBAaACIAyAGQAYAFAUAIIAmAWQARAOANASQANAUAIAYQAIAaACAfQADAdgEAaQgDAYgKAVQgJAUgOARIgiAdQgSAMgXAJIgwAQIg2ALIg7AHIg5ADg");
	this.shape_1.setTransform(388.0872,370.43);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(356.5,347.9,63.30000000000001,45.10000000000002);


(lib.shape111 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 9
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(5.2,1,1).p("ACrmqQAQAlAOAxQAOAyAMBAQAMBAAJBQIAKBOIAFAkIAEAkIAJBDIAGA9IAFA4IADAzIAAAuIgDApIgHAkIgLAgIgQAbIgUAXQgMAKgPAJQgOAIgSAHQgRAGgVAFIgtAIIgRABIgRAAIgggFIgfgKIgggPIgegVIgdgZIgcggIgagkIgZgpIgXguQgWgxgQg6QgSg7gLhCQgMhFgGhLQgFhMAAg+QgBg9AFgxIAHgvIAIgoIAMgjIANgeIAQgaIATgVIAUgSIAXgPIAZgLIAcgJIAdgHIAggFIAcgDIAagBIAaADIAYAGIAXAJIAWAOIAVASIATAXIASAcg");
	this.shape.setTransform(-8.3273,-11.025);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#EBF0CA").s().p("AA5IyIgggFIgfgKIgggPIgegVIgdgZIgcggIgagkIgZgpIgXguQgWgxgQg6QgSg7gLhCQgMhFgGhLQgFhMAAg+QgBg9AFgxIAHgvIAIgoIAMgjIANgeIAQgaIATgVIAUgSIAXgPIAZgLIAcgJIAdgHIAggFIAcgDIAagBIAaADIAYAGIAXAJIAWAOIAVASIATAXIASAcIARAiQAQAlAOAxQAOAyAMBAQAMBAAJBQIAKBOIAFAkIAEAkIAJBDIAGA9IAFA4IADAzIAAAuIgDApIgHAkIgLAgIgQAbIgUAXQgMAKgPAJQgOAIgSAHQgRAGgVAFIgtAIIgRABg");
	this.shape_1.setTransform(-8.3273,-11.025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer 8
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#FFFFFF").ss(5.2,1,1).p("AiaogQAMgGAOgEIAcgGIBAgCIAcACIAZADIAaAFIAZAIIAYAKIAYANIAVARIAVAWIATAaIASAgQASAkANAvQAOAxAKA+QAKBAAGBPQAWEuguChQgWBQgnAtQgmAsg3ALIgtAGQgVABgUgCQglgEghgRIgegUIgbgaQgagdgUgoQgUgngQg0QgPgxgLg9QgLg6gJhHQgHhBgGhPQgGhNAAg/QgBg/AEgzQAEgzAKgoQAEgTAGgSIANggIAQgbQAIgMAKgKIAVgSg");
	this.shape_2.setTransform(94.9104,-24.5929);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#EBF0CA").s().p("AACIxQglgEghgRIgegUIgbgaQgagdgUgoQgUgngQg0QgPgxgLg9QgLg6gJhHQgHhBgGhPQgGhNAAg/QgBg/AEgzQAEgzAKgoQAEgTAGgSIANggIAQgbQAIgMAKgKIAVgSIAXgOQAMgGAOgEIAcgGIBAgCIAcACIAZADIAaAFIAZAIIAYAKIAYANIAVARIAVAWIATAaIASAgQASAkANAvQAOAxAKA+QAKBAAGBPQAWEuguChQgWBQgnAtQgmAsg3ALIgtAGIgSABIgXgCg");
	this.shape_3.setTransform(94.9104,-24.5929);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2}]}).wait(1));

	// Layer 7
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#FFFFFF").ss(5,1,1).p("AAznxIAYAJIAXANIAXAQIAVAUIATAZQAUAbAPAlQAQAmAMAwQAMAyAIA+QAJBAADBOIAEBGIABAhIACAfIADA6IABA0IAAAvIgCApIgEAjIgIAgIgLAbIgQAXIgTATIgZAQIgfANIgkALIgrAIIgxAGIgpACIglgDIghgIIgdgNQgNgIgMgKIgXgXIgTgbIgRghIgOgmQgGgTgFgXIgKgwIgIg0IgHg6IgFg+IgFhDIgEhHQgDhKADg9QACg7AIgwQAHguANglQAMgiARgaQAQgYAUgRQAUgQAXgJQAWgJAbgCIAZgCIANAAIAOABIAaADIAaAFg");
	this.shape_4.setTransform(44.4682,-22.175);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#EBF0CA").s().p("Ag3H/IghgIIgdgNQgNgIgMgKIgXgXIgTgbIgRghIgOgmQgGgTgFgXIgKgwIgIg0IgHg6IgFg+IgFhDIgEhHQgDhKADg9QACg7AIgwQAHguANglQAMgiARgaQAQgYAUgRQAUgQAXgJQAWgJAbgCIAZgCIANAAIAOABIAaADIAaAFIAZAHIAYAJIAXANIAXAQIAVAUIATAZQAUAbAPAlQAQAmAMAwQAMAyAIA+QAJBAADBOIAEBGIABAhIACAfIADA6IABA0IAAAvIgCApIgEAjIgIAgIgLAbIgQAXIgTATIgZAQIgfANIgkALIgrAIIgxAGIgpACg");
	this.shape_5.setTransform(44.4682,-22.175);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4}]}).wait(1));

	// Layer 6
	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f().s("#FFFFFF").ss(5.3,1,1).p("AkDmeQALglAPgbQAPgZATgRQATgRAXgIQAWgIAagCIAagBIAbACIAbAEIAaAGIAZAJIAYALIAYAPIAWASIAWAXIAUAbQAVAeARAnQATAqAPA0QAQA2AOBCQANBFALBSQAKBDAEA4QAFA6ABAxQAAAZgBAXQgBAXgCAVQgCAVgEATQgDAUgFARQgFARgHAQQgGAPgIAOIgSAZIgVAWIgYASIgcAPIggALIgjAHIgzAFIgrgCIgogIIgigPIgegUIgagbIgWggIgUgmIgQgrIgOgxIgLg1IgKg7IgJg/IgIhEIgHhJIgIhMQgHhPgBhBQAAg/AFgzQAFgxAKgmg");
	this.shape_6.setTransform(-61.0189,-3.175);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#EBF0CA").s().p("AgQIrIgogIIgigPIgegUIgagbIgWggIgUgmIgQgrIgOgxIgLg1IgKg7IgJg/IgIhEIgHhJIgIhMQgHhPgBhBQAAg/AFgzQAFgxAKgmQALglAPgbQAPgZATgRQATgRAXgIQAWgIAagCIAagBIAbACIAbAEIAaAGIAZAJIAYALIAYAPIAWASIAWAXIAUAbQAVAeARAnQATAqAPA0QAQA2AOBCQANBFALBSQAKBDAEA4QAFA6ABAxQAAAZgBAXQgBAXgCAVQgCAVgEATQgDAUgFARQgFARgHAQQgGAPgIAOIgSAZIgVAWIgYASIgcAPIggALIgjAHIgzAFg");
	this.shape_7.setTransform(-61.0189,-3.175);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6}]}).wait(1));

	// Layer 5
	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f().s("#FFFFFF").ss(5.2,1,1).p("AkEm4IANgeIAQgZIATgWIAUgSIAXgPIAZgLIAcgJIAdgHIAggFIAcgDIAbgBIAZADIAYAGIAXAJIAWAOIAVASIATAXIASAcIARAiQAQAmAOAwQAOAyAMBAQAMBBAJBPIAKBPIAFAlIAFAkIAEAkIAEAiIAIBAIAGA8IADA3IABAzQAAAYgCAVIgGApIgKAkIgPAgQgJAPgLAMIgaAWQgOAKgRAHIgmANIgtAIIgiABIghgGIgggNIgfgSIgfgZIgfgeIgcgjIgbgpIgaguIgYgzIgVg3IgTg7IgQhAIgOhEQgMhHgGhKQgFhMAAg+QgBg+AFgxIAHgvIAIgog");
	this.shape_8.setTransform(-218.1273,20.45);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#EBF0CA").s().p("AAgJEIgggMIgfgSIgfgZIgfgeIgcgjIgbgqIgagtIgYgzIgVg3IgTg7IgQhAIgOhEQgMhHgGhKQgFhNAAg9QgBg+AFgxIAHgvIAIgnIAMgjIANgfIAQgZIATgWIAUgSIAXgOIAZgMIAcgJIAdgHIAggFIAcgDIAbAAIAZACIAYAGIAXAKIAWANIAVASIATAXIASAdIARAhQAQAlAOAxQAOAzAMA/QAMBAAJBQIAKBPIAFAlIAFAkIAEAkIAEAhIAIBBIAGA8IADA3IABAyQAAAZgCAVIgGApIgKAkIgPAfQgJAPgLAMIgaAXQgOAJgRAIIgmANIgtAIIgiABg");
	this.shape_9.setTransform(-218.1273,20.45);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8}]}).wait(1));

	// Layer 4
	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f().s("#FFFFFF").ss(5.2,1,1).p("AA5odIAXAKIAXANIAVASIAUAVIATAbIASAgQARAjAOAwQAOAwALA/QALBAAHBPIAEApIAEApIAHBKIAGBGIAFA/IACA6IABA0QgBAZgCAWQgCAWgDATQgEAUgFAQIgMAfIgRAaIgVAWIgbAQQgOAIgRAFIgmAIIgrAEIhXgHIglgLQgSgGgQgKIgfgUIgbgaIgYgfIgVgkIgTgoIgQguIgOgyIgMg3IgLg8IgIhBIgIhFIgGhKQgFhMgBhAQgBg/AFgzQAEgzAJgnIALglIANghIAPgbIATgWIAUgSIAXgNIAagKIAcgHIBBgCIAbACIAZADIAaAFg");
	this.shape_10.setTransform(-114.0341,4.1);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#EBF0CA").s().p("AgJIpIglgLQgSgHgQgJIgfgVIgbgaIgYgeIgVgkIgTgpIgQgtIgOgyIgMg3IgLg8IgIhBIgIhGIgGhJQgFhMgBhAQgBg/AFgyQAEgzAJgoIALgmIANgfIAPgbIATgXIAUgSIAXgNIAagKIAcgHIBBgBIAbABIAZADIAaAFIAZAIIAXAKIAXANIAVARIAUAXIATAaIASAgQARAjAOAvQAOAxALA/QALBAAHBPIAEApIAEApIAHBKIAGBGIAFA/IACA6IABA0QgBAZgCAVQgCAXgDATQgEAUgFAQIgMAfIgRAaIgVAWIgbAQQgOAIgRAFIgmAIIgrADg");
	this.shape_11.setTransform(-114.0341,4.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_11},{t:this.shape_10}]}).wait(1));

	// Layer 3
	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f().s("#FFFFFF").ss(5,1,1).p("AAXo5IAZAHIAZAJIAXANIAWAQIAVAUIAUAZQATAbAPAlQAQAmAMAwQANAyAIA+QAIBAAEBOIADBIIACAiIACAiIACAhIACAfIADA9IACA4IgBA0IgDAvQgCAYgDAUQgEAVgGASQgGATgHAPQgIARgLAOQgKAOgNAMIgdAVIgjARIgqAMIgyAIQgqAEgkgLQgjgKgdgZQgdgYgXgmQgWgkgRgwQgRgugNg6QgMg3gJhCQgIg9gGhJIgJiQQgDhKACg9QACg7AIgwQAIguAMglQAMgiARgaQAQgYAVgRQATgQAYgJQAWgJAagCIAagCIANAAIANABIAbADg");
	this.shape_12.setTransform(-165.2818,13.3033);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#EBF0CA").s().p("AgmI6QgjgKgdgZQgdgYgXgmQgWgkgRgwQgRgugNg6QgMg3gJhCQgIg9gGhJIgJiQQgDhKACg9QACg7AIgwQAIguAMglQAMgiARgaQAQgYAVgRQATgQAYgJQAWgJAagCIAagCIANAAIANABIAbADIAZAFIAZAHIAZAJIAXANIAWAQIAVAUIAUAZQATAbAPAlQAQAmAMAwQANAyAIA+QAIBAAEBOIADBIIACAiIACAiIACAhIACAfIADA9IACA4IgBA0IgDAvQgCAYgDAUQgEAVgGASQgGATgHAPQgIARgLAOQgKAOgNAMIgdAVIgjARIgqAMIgyAIIgWACQgdAAgbgJg");
	this.shape_13.setTransform(-165.2818,13.3033);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_13},{t:this.shape_12}]}).wait(1));

	// Layer 2
	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f().s("#FFFFFF").ss(5.3,1,1).p("AiTowIAZgDIA1ABIAbAEIAaAGIAYAJIAYALIAXAPIAWASIAVAXIAUAbQAUAeARAoQATApAPA0QARA2AOBDQAOBEANBSIAGAoIAGAmIAGAlIAFAjIAKBCIAHA7IAFA2IACAvIgBAqIgFAkQgDARgGAOIgOAbIgUAVQgLAKgOAHQgOAIgRAFIgmAJIgtAFIgMABIgGAAIgCAAIgBAAIgBAAIgDABIgbAAIgcgDIgagHIgcgNIgagRIgbgXIgZgcQgZgegXgoQgXgpgUgyQgUgzgQg7QgRg9gNhFQgNhIgIhNQgHhPgChBQgBg/AFgzQAFgxALgmQAKglAQgbQAPgZATgRQATgQAYgJg");
	this.shape_14.setTransform(-269.6583,26.625);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#EBF0CA").s().p("AAaIxIgagHIgcgNIgagRIgbgXIgZgcQgZgegXgoQgXgpgUgyQgUgzgQg7QgRg9gNhFQgNhIgIhNQgHhPgChBQgBg/AFgzQAFgxALgmQAKglAQgbQAPgZATgRQATgQAYgJIAXgHIAZgDIA1ABIAbAEIAaAGIAYAJIAYALIAXAPIAWASIAVAXIAUAbQAUAeARAoQATApAPA0QARA2AOBDQAOBEANBSIAGAoIAGAmIAGAlIAFAjIAKBCIAHA7IAFA2IACAvIgBAqIgFAkQgDARgGAOIgOAbIgUAVQgLAKgOAHQgOAIgRAFIgmAJIgtAFIgMABIgGAAIgCAAIgBAAIgBAAIgDABIgbAAg");
	this.shape_15.setTransform(-269.6583,26.625);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_15},{t:this.shape_14}]}).wait(1));

	// Layer 1
	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f().s("#FFFFFF").ss(5.3,1,1).p("AhLiiIAggGIAigCIAlADIAmAGIAnAKQATAGASAIIAiASIAfAVIAaAYIAUAbQAIAOAFAQQAEAQgBAPQAAASgFARQgGATgLATQgMAUgRAVQgKALgQAIQgQAIgWAGIguAHIg0ADIg3gDIgcgDIgcgFIg3gNQgbgHgXgKQgZgKgTgMQgUgMgOgOQgPgPgIgPQgIgRAAgRQABgSAJgSQAKgVATgUQAVgWAfgXQAggXAtgYg");
	this.shape_16.setTransform(-136.0472,-196.725);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#EBF0CA").s().p("AABCoIgcgDIgcgFIg3gNQgbgHgXgKQgZgKgTgMQgUgMgOgOQgPgPgIgPQgIgRAAgRQABgSAJgSQAKgVATgUQAVgWAfgXQAggXAtgYIAagLIAggGIAigCIAlADIAmAGIAnAKQATAGASAIIAiASIAfAVIAaAYIAUAbQAIAOAFAQQAEAQgBAPQAAASgFARQgGATgLATQgMAUgRAVQgKALgQAIQgQAIgWAGIguAHIg0ADg");
	this.shape_17.setTransform(-136.0472,-196.725);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_17},{t:this.shape_16}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-301.6,-216.4,426.40000000000003,302.1);


(lib.shape110 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(3,1,1).p("AgXhrIAhAJQAQAFAOAGQAPAHANAIIAXAQIAUASIAPASIALATIAGASIACASIgEARIgKARIgPAOIgUAMIgbAJIgiAGIgmACIgfgDIgagIIgYgNIgTgQIgQgTIgMgVIgIgVIgEgWIgBgWIAEgVQAEgKAFgJIAMgQQAIgHAJgFQAKgFAMgDIAagCg");
	this.shape.setTransform(89.425,31.8);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#EBF0CA").s().p("AgiBtIgagIIgYgMIgTgRIgQgTIgMgVIgIgWIgEgVIgBgWIAEgVQAEgKAFgIIAMgQQAIgIAJgEQAKgGAMgCIAagDIAfAEIAhAJQAQAFAOAGQAPAHANAIIAXAQIAUARIAPATIALATIAGASIACASIgEASIgKAQIgPAOIgUAMIgbAJIgiAGIgmACg");
	this.shape_1.setTransform(89.425,31.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(73.5,19.2,31.900000000000006,25.3);


(lib.shape109 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(5.3,1,1).p("AhliHQAYgJAYgEIAtgFIAnADIAlAJQAQAGAPAKIAbATIAWAXIARAaIALAdIAFAcIgBAdIgIAdIgPAaIgWAYQgNALgRAJQgRAKgUAGIgnAJIgjABIgigGIgfgLIgbgRIgZgUIgUgXIgQgZIgMgbQgFgOgCgNIgCgcQABgOADgNQADgNAGgLIAQgWQAJgKANgIQAMgIAQgGg");
	this.shape.setTransform(99.175,6.6);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#EBF0CA").s().p("AgoCUIgfgLIgbgRIgZgUIgUgXIgQgZIgMgbQgFgPgCgNIgCgbQABgOADgNQADgNAGgLIAQgWQAJgKANgIQAMgIAQgGQAYgIAYgFIAtgEIAnACIAlAJQAQAHAPAJIAbATIAWAYIARAZIALAdIAFAcIgBAdIgIAcIgPAbIgWAYQgNALgRAJQgRAJgUAHIgnAJIgjABg");
	this.shape_1.setTransform(99.175,6.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(78.5,-11.3,41.400000000000006,35.900000000000006);


(lib.shape108 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(5.3,1,1).p("AghiCIAtgNIAogFIAiACIAbAJQAMAGAJAIIAQATIAJAWIAEAaIgDAbIgHAcIgNAbIgTAcIgYAaQgNANgQAKQgQAMgSAIQgSAKgTAGIgmAJIggABIgagFQgMgEgKgGIgRgQIgNgTQgFgKgCgMQgDgMgBgNQAAgNACgOIAFgZIALgbIAOgaIASgYIAWgVQANgLANgHg");
	this.shape.setTransform(52.17,-153.875);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#EBF0CA").s().p("AhjCQQgMgEgKgGIgRgQIgNgTQgFgKgCgMQgDgMgBgNQAAgNACgOIAFgZIALgbIAOgaIASgYIAWgVQANgLANgHIAfgOIAtgNIAogFIAiACIAbAJQAMAGAJAIIAQATIAJAWIAEAaIgDAbIgHAcIgNAbIgTAcIgYAaQgNANgQAKQgQAMgSAIQgSAKgTAGIgmAJIggABg");
	this.shape_1.setTransform(52.17,-153.875);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(33.3,-171.4,37.8,35.099999999999994);


(lib.shape107 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(3,1,1).p("ABxiJQAMAGAJAIIAQATIAJAWIAEAaIgDAbIgHAcIgNAbIgTAcIgYAaIgdAXIgiAUIglAQIgmAJIggABIgagFIgWgKIgRgQQgIgIgFgLQgFgKgCgMIgEgZIACgbQACgNADgMQAEgOAHgNIAOgaIASgYIAWgVIAagSQAPgIAQgGQAYgJAVgEIAogFIAiACQAPADAMAGg");
	this.shape.setTransform(86.425,63.075);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#EBF0CA").s().p("AhjCQIgWgKIgRgQQgIgIgFgLQgFgKgCgMIgEgZIACgbIAFgZQAEgOAHgNIAOgaIASgYIAWgVIAagSQAPgIAQgGQAYgJAVgEIAogFIAiACQAPADAMAGQAMAGAJAIIAQATIAJAWIAEAaIgDAbIgHAcIgNAbIgTAcIgYAaIgdAXIgiAUIglAQIgmAJIggABg");
	this.shape_1.setTransform(86.425,63.075);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(68.7,46.7,35.5,32.8);


(lib.shape106 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(4,1,1).p("ACEhKIAeAYIAYAaIARAZQAHAOADANQADANgBANQAAAMgFALQgFAMgIAJQgKAKgNAIQgNAIgSAFIgpAIIgzACIg9gFIgogJQgSgFgSgIQgRgHgPgKQgPgJgOgMIgYgWIgTgZIgOgZIgIgZIgDgZIAEgXIAKgVIARgSQALgIANgGIAggKIAogEIAwADIAxAIIAuAOQAWAIATAKg");
	this.shape.setTransform(-83.1889,-166.325);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#EBF0CA").s().p("AgKCGIgogJQgSgFgSgIQgRgHgPgKQgPgJgOgMIgYgWIgTgZIgOgZIgIgZIgDgZIAEgXIAKgVIARgSQALgIANgGIAggKIAogEIAwADIAxAIIAuAOQAWAIATAKIAkAVIAeAYIAYAaIARAZQAHAOADANQADANgBANQAAAMgFALQgFAMgIAJQgKAKgNAIQgNAIgSAFIgpAIIgzACg");
	this.shape_1.setTransform(-83.1889,-166.325);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer 1
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#FFFFFF").ss(4,1,1).p("AhfiLIAigGIAkgEIAkgBIAkACIAjAFIAiAHIAeALIAaAOIAVARIAPAVQAGAMACANQADANgCAPQgCAQgGAPQgHASgLATQgMATgQAVQgPASgSANQgRANgUAHQgTAIgVACQgUADgVgCIgpgIQgUgFgUgJQgUgIgSgLIgjgZIgdgbIgXgeIgQgeQgGgPgBgPQAAgQAEgOQAFgOALgMIAcgYQASgKAZgIg");
	this.shape_2.setTransform(-228.5331,-102.7806);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#EBF0CA").s().p("AAMCWIgpgIQgUgFgUgJQgUgIgSgLIgjgZIgdgbIgXgeIgQgeQgGgPgBgPQAAgQAEgOQAFgOALgMIAcgYQASgKAZgIIAfgIIAigGIAkgEIAkgBIAkACIAjAFIAiAHIAeALIAaAOIAVARIAPAVQAGAMACANQADANgCAPQgCAQgGAPQgHASgLATQgMATgQAVQgPASgSANQgRANgUAHQgTAIgVACIgWACIgTgBg");
	this.shape_3.setTransform(-228.5331,-102.7806);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-252.3,-182.2,192.70000000000002,96.49999999999999);


(lib.shape105 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(4,1,1).p("AC2guQAKAQAFARIAHAiQAAATgEATQgFAUgLATQgLAVgRAUIgXATIgcANIgfAGIgjABIgkgFIgjgJIgkgPIgigTIgfgXIgbgbIgVgeIgPghIgGgjQgBgUADgTQAEgUAJgVQAJgVAPgVIATgTIAagMIAfgGIAjAAIAmAFIAlAKIAmAQIAlATQASALAPAMIAcAbg");
	this.shape.setTransform(-0.0086,0.025);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#EBF0CA").s().p("AADCtIgjgJIgkgPIgigTIgfgXIgbgbIgVgeIgPghIgGgjQgBgUADgTQAEgUAJgVQAJgVAPgVIATgTIAagMIAfgGIAjAAIAmAFIAlAKIAmAQIAlATQASALAPAMIAcAbIAXAfQAKAQAFARIAHAiQAAATgEATQgFAUgLATQgLAVgRAUIgXATIgcANIgfAGIgjABg");
	this.shape_1.setTransform(-0.0086,0.025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-22.3,-19.8,44.7,39.7);


(lib.shape104 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(8,1,1).p("AG5ApQgNAdgQAdQgRAdgUAaQgUAcgXAaQgXAZgZAXQgaAXgbAUQgcAUgcAQQgeAQgdAMQgeANgeAHIg8AJIgeAAIgdgCQgagEgagIQgagHgZgKQgZgLgYgNIgugeIgqgiIgngnIgkgpIgegtIgagwIgTgxIgOgyIgHgxQgBgaACgYQACgZAGgYQAGgZALgWQAKgYAPgVQAUgeAYgXQAWgWAagRQAZgQAdgLQAagLAfgIIA+gKIBBgEIAigBIAjAAIAiABIAJABIAEAAIAFAAIAEAAIAFAAIACAAIABAAIABAAIACAAIADABIABAAIACAAIABAAIABAAIABAAIAHAAIBaAFIBcANIClBcQAVAUAPAYQAOAXAIAbQAIAZACAdQADAbgEAdQgDAcgIAeQgIAcgNAeg");
	this.shape.setTransform(-251.8301,-153.95);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F4F7D4").s().p("Ag/GGQgagEgagIQgagHgZgKQgZgKgYgOIgugeIgqgiIgngnIgkgqIgegtIgagvIgTgxIgOgyIgHgxQgBgaACgYQACgZAGgYQAGgZALgWQAKgYAPgVQAUgdAYgYQAWgWAagRQAZgQAdgLQAagLAfgIIA+gJIBBgFIAigBIAjAAIAiABIAJABIAEAAIAFAAIAEABIAFAAIACAAIABAAIABAAIACAAIADAAIABAAIACAAIABAAIABAAIABAAIAHAAIBaAFIBcAOIClBbQAVAUAPAZQAOAWAIAbQAIAaACAcQADAbgEAeQgDAcgIAdQgIAdgNAdQgNAdgQAdQgRAdgUAaQgUAcgXAZQgXAagZAXQgaAXgbAUQgcAUgcAQQgeAQgdAMQgeANgeAHIg8AJIgeABg");
	this.shape_1.setTransform(-251.8301,-153.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-303.3,-197.1,103,86.39999999999999);


(lib.shape103 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(8,1,1).p("AH0CDQgPAmgaAhQgZAegkAZQgiAYgqASIgrAQIgtANIgvAKIgwAHIhhAFIgwgCIgvgDIhSgMQgpgIglgLQgogLgigPQglgQgfgTQgggUgagYQgbgZgUgdQgVgegNgiQgOgkgFgoQgDgZABgZQABgYAGgXQAGgWAKgVQAKgVAOgUQANgSARgSQAQgRAUgPQATgPAXgOQAVgNAZgLQAXgMAagJIA1gRIA2gMIA4gIIA4gEIA3AAIA2AFIA1AKIBOAVQAnAMAjAQQAlAQAfATQAiAUAbAXQAdAYAWAaQAWAcAQAfQAQAhAHAjQAIAjgBAoQgBAtgPApg");
	this.shape.setTransform(266.3831,35.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F4F7D4").s().p("AgGFdIgvgEIhSgMQgpgIglgLQgogMgigOQglgQgfgTQgggUgagYQgbgZgUgdQgVgegNgiQgOgkgFgoQgDgZABgZQABgYAGgXQAGgWAKgVQAKgVAOgUQANgSARgSQAQgRAUgPQATgPAXgNQAVgNAZgMQAXgLAagKIA1gQIA2gNIA4gIIA4gEIA3AAIA2AGIA1AJIBOAVQAnAMAjAQQAlAQAfATQAiAUAbAXQAdAYAWAaQAWAdAQAeQAQAgAHAjQAIAkgBAoQgBAugPAoQgPAmgaAgQgZAfgkAZQgiAYgqASIgrAQIgtANIgvAKIgwAGIhhAGg");
	this.shape_1.setTransform(266.3831,35.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(210.8,-3.4,111.19999999999999,77.9);


(lib.shape102 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 7
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(8,1,1).p("AkzjwQAZgTAdgOIA9gWIBCgLQAigCAkABIBGAIIBGAQQAhAIAfAMQAgALAdAPQAeAPAaAQIAxAmQAXAVARAXQASAYAMAaQAMAbAFAeQAFAegCAhQgDAjgMAgQgLAfgUAcQgTAagaAWQgZAUgfARQgPAIgRAHIghANIgjAKIgkAHIgkAFIglABIglAAIgkgCIgpgIIgpgKIgogPQgUgIgTgKQgTgKgSgMIgjgZIgggaIgdgdIgaggIgVghIgRgjIgMgkIgHglQgCgSABgTIAGgnIAMglQAOgiAUgaQATgaAZgVg");
	this.shape.setTransform(-135.6536,-147.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F4F7D4").s().p("AALE1IgkgDIgpgHIgpgLIgogPQgUgJgTgJQgTgLgSgLIgjgYIgggbIgdgdIgaggIgVgiIgRgiIgMgkIgHglQgCgSABgTIAGgmIAMgmQAOgiAUgbQATgZAZgUQAZgUAdgOIA9gVIBCgLQAigEAkACIBGAIIBGAPQAhAJAfALQAgAMAdAOQAeAPAaASIAxAlQAXAVARAXQASAYAMAaQAMAbAFAeQAFAdgCAiQgDAjgMAgQgLAggUAbQgTAZgaAWQgZAVgfARQgPAIgRAHIghAMIgjAKIgkAIIgkAFIglACg");
	this.shape_1.setTransform(-135.6536,-147.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer 6
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#FFFFFF").ss(5.3,1,1).p("Aimi5IAJgIIAMgFIAOgDIAPgBIAjADIAmAJIApAQIApAVQAUAMAUAOIAlAdQASAQAOARQAQARALASQALASAHARQAHATABATQABATgEATQgFATgMATQgMATgTARIgYASQgNAIgPAGIgfAKIghAFIgiABIghgEIgigJIgfgPIgdgUQgOgMgMgOIgVggIgPgnIgJgtQgDgYABgbQABgdAFgfQAGggAJgiQAEgNAJgIg");
	this.shape_2.setTransform(-261.2687,-44.475);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#EBF0CA").s().p("AghDHIgigJIgfgPIgdgUQgOgMgMgOIgVggIgPgnIgJgtQgDgYABgbQABgdAFgfQAGggAJgiQAEgNAJgIIAJgIIAMgFIAOgDIAPgBIAjADIAmAJIApAQIApAVQAUAMAUAOIAlAdQASAQAOARQAQARALASQALASAHARQAHATABATQABATgEATQgFATgMATQgMATgTARIgYASQgNAIgPAGIgfAKIghAFIgiABg");
	this.shape_3.setTransform(-261.2687,-44.475);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2}]}).wait(1));

	// Layer 5
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#FFFFFF").ss(5.3,1,1).p("ADYhpIAkAaIAiAbIAeAdIAZAdIATAfIAMAeIAFAeQAAAPgEAOIgPAcQgKANgPANQgPAMgVAMQgOAGgRAGIglAJIgrAGIgwACIgzAAIg2gFIg1gIIg3gNIg2gQQgagJgZgLQgZgMgXgNIgrgdQgUgQgRgSQgRgSgNgUQgNgVgJgWQgJgXgDgYQgHgtAHgjQAGggASgWQARgVAbgNQAYgMAhgEIBEgDIBHAHIBHANIAhAIIAeAJIAkALIAmAPIAnASIAnAWg");
	this.shape_4.setTransform(97.075,-104.325);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#EBF0CA").s().p("ABXDpIg2gFIg1gIIg3gNIg2gQQgagJgZgLQgZgMgXgNIgrgdQgUgQgRgSQgRgSgNgUQgNgVgJgWQgJgXgDgYQgHgtAHgjQAGggASgWQARgVAbgNQAYgMAhgEIBEgDIBHAHIBHANIAhAIIAeAJIAkALIAmAPIAnASIAnAWIAmAYIAkAaIAiAbIAeAdIAZAdIATAfIAMAeIAFAeQAAAPgEAOIgPAcQgKANgPANQgPAMgVAMQgOAGgRAGIglAJIgrAGIgwACg");
	this.shape_5.setTransform(97.075,-104.325);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4}]}).wait(1));

	// Layer 4
	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f().s("#FFFFFF").ss(6,1,1).p("ACOjSIBKAQIBFAWQAhANAcARIAzAmQAYAUAQAZQARAZAKAcIABAXIgDAVIgGARIgKAPQgGAIgIAFIgRAMIgXAKIgaAJIgeAJIgjAIIgoAJIgVAFIgXAFIgwAKIg2ANIg6AOIg+AQIggAHIgkAHIgnAFIgqADIgrAAIgrgDIgrgHQgVgFgTgGQgUgHgRgJIgigWIgcgaIgVgjQgTgngCgzQgBg1AUhEIAFgNIAKgMQAMgMATgLIAsgUIA2gTIBAgOIBHgKIBLgGIBOgBIBOAEg");
	this.shape_6.setTransform(21.3726,-90.3);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#EBF0CA").s().p("AjwDeIgrgHQgVgFgTgGQgUgHgRgJIgigVIgcgbIgVgiQgTgngCgzQgBg2AUhEIAFgMIAKgNQAMgMATgLIAsgUIA2gSIBAgPIBHgKIBLgGIBOgBIBOAEIBNAKIBKAPIBFAXQAhAOAcAQIAzAlQAYAWAQAXQARAZAKAdIABAXIgDAUIgGASIgKAPQgGAIgIAFIgRAMIgXAKIgaAJIgeAJIgjAJIgoAJIgVAEIgXAFIgwAKIg2ANIg6AOIg+ARIggAHIgkAGIgnAFIgqACIgrABg");
	this.shape_7.setTransform(21.3726,-90.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6}]}).wait(1));

	// Layer 3
	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f().s("#FFFFFF").ss(5,1,1).p("ADmhHQANARAFASQAFATgDAUQgDAVgNAVQgNAXgXAXQgYAZgiAZQgNAIgOAIQgPAHgQAGIgiALIgkAHIgkAEIgmgBIgkgFIgjgLQgRgGgPgJIgcgWQgOgNgKgPQgLgQgHgTQgHgTgEgXQgEgXAAgZIAGg6QAFgfAKgiIAFgNIAJgKIANgJIAPgHIATgGIAUgEIAWgDIAMgBIAGAAIAGAAIA0ACIA2AHIA3ANQAcAHAZAKIAwAXQAWAMASAPQASAPAMAQg");
	this.shape_8.setTransform(-50.2187,-77.05);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#EBF0CA").s().p("Ag+C/IgkgFIgjgKQgRgHgPgJIgcgWQgOgNgKgPQgLgQgHgSQgHgUgEgXQgEgXAAgZIAGg6QAFgfAKgiIAFgMIAJgLIANgJIAPgHIATgGIAUgEIAWgDIAMgBIAGAAIAGAAIA0ACIA2AHIA3AMQAcAJAZAJIAwAXQAWAMASAPQASAPAMAQQANARAFASQAFAUgDATQgDAVgNAVQgNAXgXAYQgYAYgiAZQgNAIgOAIQgPAIgQAFIgiALIgkAHIgkAEg");
	this.shape_9.setTransform(-50.2187,-77.05);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8}]}).wait(1));

	// Layer 2
	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f().s("#FFFFFF").ss(5.3,1,1).p("Ah6jhQAJgEAIgEQARgIAXgFIAXgDIAagBIA1ACIA4AHIA3AMIAzAOIAWAIIAVAIIARAIIAPAIIAaARIAUAUIAQAVIAKAWIAGAXIABAZIgDAZIgIAZIgNAZIgRAaIgVAbIgZAZQgcAagjAZQgkAZgrAWIgdAOIgjAMIgoALIgpAJIgsAGIgtADIgtgBIgrgGIgogLIgjgRIgfgYQgOgOgKgRQgKgRgGgVQgGgWgCgZQgBgaAEgdQAEgeAKgiQAHgaALgVQAJgTANgQIAbgcIAOgLIAPgJIAQgJIAQgIIARgHIARgHQADgBAFgCQAGgCADgCQAKgEAHgDg");
	this.shape_10.setTransform(-110.6704,-78.525);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#EBF0CA").s().p("AibD6IgrgGIgogLIgjgRIgfgYQgOgOgKgRQgKgRgGgVQgGgWgCgZQgBgaAEgdQAEgeAKgiQAHgaALgVQAJgTANgQIAbgcIAOgLIAPgJIAQgJIAQgIIARgHIARgHIAIgDIAJgEIARgHIARgHIARgIQARgIAXgFIAXgDIAagBIA1ACIA4AHIA3AMIAzAOIAWAIIAVAIIARAIIAPAIIAaARIAUAUIAQAVIAKAWIAGAXIABAZIgDAZIgIAZIgNAZIgRAaIgVAbIgZAZQgcAagjAZQgkAZgrAWIgdAOIgjAMIgoALIgpAJIgsAGIgtADg");
	this.shape_11.setTransform(-110.6704,-78.525);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_11},{t:this.shape_10}]}).wait(1));

	// Layer 1
	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f().s("#FFFFFF").ss(6,1,1).p("AD3kqQAeAPAdAWQAcAUAaAaQAZAYAXAbIApA2IAhA2QADAZgFAZQgFAYgNAYQgNAYgWAXQgVAXgeAWQg8AthfAoQhgAoiBAjIgfAIIglAJQgsAKgnAFIhaAJIhWgFQgsgIgfgRQgigTgTgfQgUgigCgwQgCg0AThDQAHgaALgVQAJgSANgQIAbgcIAOgLIAPgJIAQgJIAQgIIARgHIARgHIAIgDIAJgEIARgHIARgHQAJgEAIgEIAjgVIASgMIATgNIASgPIATgOIASgPIASgPIATgPIASgOIAigZIAggUQARgIAOgDQAjgJAkABQAhAAAiAKQAgAJAgAQg");
	this.shape_12.setTransform(-196.753,-71.305);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#EBF0CA").s().p("AlLFKQgsgIgfgRQgigTgTgfQgUgigCgwQgCg0AThDQAHgaALgVQAJgSANgQIAbgcIAOgLIAPgJIAQgJIAQgIIARgHIARgHIAIgDIAJgEIARgHIARgHIARgIIAjgVIASgMIATgNIASgPIATgOIASgPIASgPIATgPIASgOIAigZIAggUQARgIAOgDQAjgJAkABQAhAAAiAKQAgAJAgAQQAeAPAdAWQAcAUAaAaQAZAYAXAbIApA2IAhA2QADAZgFAZQgFAYgNAYQgNAYgWAXQgVAXgeAWQg8AthfAoQhgAoiBAjIgfAIIglAJQgsAKgnAFIhaAJg");
	this.shape_13.setTransform(-196.753,-71.305);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_13},{t:this.shape_12}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-284,-182.3,421.4,160.8);


(lib.shape101 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#DCE3AE","#98C26B"],[0,1],0,-200,0,200).s().p("Egu3AfQMAAAg+fMBdvAAAMAAAA+fg");
	this.shape.setTransform(300,200);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,600,400);


(lib.shape98 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 2
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#9DC15A","#CDDB97"],[0,1],-385.9,166.8,0,-385.9,166.8,1071.3).s().p("EhbNAlzIAxghIAzgfIAogYIAzgeIA/glIBJgrICyhnIDUh4QEEiRD9iGIEliXQCdhPCYhKQClhPCehIQCphNCihFQCshJCig/QCshCChg4QCrg7CeguQClgxCZgiQCfglCQgWQCWgWCGgGIC2gJICwgIIFNgTIE2gWICVgNICQgOICMgQICJgSICHgTICDgXICDgYICAgbIB/geIB/giIB/gkIB+goICAgsICAgvQCBgyCFg6QCEg6CKhDQCKhECRhNQCRhPCbhZQCZhYClhmQCjhkCzhzIDNiBIDIh+IBjg+IBig9IBig7IBfg8IBfg7IBeg6IC4h0ICzh0ICuh0ICph1ICih3QBRg+BLg9QBOg+BIg/QBLhABFhCQBHhDBChEQBDhFA9hIIBYhnIgmAwIhYBoIhnBzIh1B9IiDCFIiOCNIiYCSIijCWIisCZIizCaQhdBOhdBLQhhBNhgBLIjGCUQhlBLhkBFQjSCTjKB6IhKAuIhKAtIiRBYIiNBVIiMBUIiIBRIiGBOIiEBMIiDBIIiBBHIiBBDIiABBQhAAgg/AdQiBA+h+A1QiCA4iAAuQiDAxiDAoQiIAqiHAiQiLAiiNAbQiRAbiVAUIkzAfIihAKIgCAAIgDAAIgPABIgVABIgpACIhTACIrMgRQh1gIiKALQiGALiZAdQiTAbijArQidApirA3QijA1ixBCQinA+izBJQioBFiyBPQimBKitBRQiiBNimBSQiaBMicBRIkeCXIkACNQhyA/hqA9IheA3IhUAxIhIAsIg6AkIgtAdIggAVQiTBoiCB3g");
	this.shape.setTransform(-4.25,-52.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer 1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["#DCE3AE","#AAC86A"],[0,1],239.4,-509.7,-284.8,436).s().p("Eg7GA1qIj0gTIhugKIhmgLIi1gZIiagdQhGgQg7gSIg4gSIgzgVQgYgKgWgLIgqgXIgmgZIghgaIgegbIgcgeIgYgfIgWghIgUgjIgSglIgQgnIgQgpIgPgrIgOgtIgOgwIgPgyIgHgaIgIgaIgQg3IgRg5IgTg8IgPg4IgIg6IgDg7IABg7IAFg8IAHg8IAEgdIAEgdIAEgcIAFgcIAEgcIAEgaIAEgaIADgaIAFgwIABgsQAAgVgCgSIgIgiQgGgPgJgNQgIgNgNgJIGqoGQgBgRgEgPIgKgdQgFgNgIgMIgSgWIgVgUIgYgTIgagRIgcgRIgPgHIgPgJIgPgIIgPgIIgPgIIgPgJIgegSIgegUIgcgWIgagYIgYgcQg8hNglhSQgjhPgOhUQgOhPAGhVQAGhQAYhVQAXhQAnhVQAlhPA0hUQAxhPA/hTQA7hNBHhSQBChLBNhRIBLhMIBMhKIBMhKIBOhHIBMhGIBMhEIAlgiIAlghIAkggIAjggIBFg+IBBg8IA+g6IA4g3IAzg0IAugyQA2g+A7gyQA5gxA+gmIA+giIA/geIBAgYIBBgTIBCgOIBEgLIBFgHIAjgCIABAAIABAAIACAAIAEgBIAJAAIACAAIABAAIACAAIAEAAIAJAAIEiANIULBnIChgQICZgMICTgJICOgHIBFgDIBFgDIGNgUIRWjIQBDgVBCgZQA+gYA9gcQA5gaA5geQA2gbA3ggIBng9IAyggIAxggIAxggIAwggIAvggIAwghIAwggIAwggIAwggIAxgfIBjg9QA2gfAzgbQA3gdA2gZQA6gbA7gXQA+gYA/gUICGgnQBIgSBIgLICKgRICGgEIBBABIADAAIABAAIABAAIACAAIABAAIAAAAIABAAIAEAAIACAAIABAAIABAAIAIABIABAAIABAAIACAAIAEAAIAgACIBAAFIA/AHIA/AIIA+AJIA9AJIA+AKIA9ALIAeAFIAfAFIA9AKIA8AKIA9AJIA9AIIA+AGIA9AFIB9AFIA/gCIBAgDQBCgGBAgLQBEgLBCgTQBGgTBFgaICBgzIA7gZIA5gaIA2gaIA1gaIBlg4QAxgdAwggIBihEIBlhNIBrhYQgrCvgzCkQgzCjg6CaQg5CZhCCRQhACPhJCJQhICGhPCAQhPB/hXB6QhVB3hdB0QhcBxhlBuQhjBshrBqQhpBnh0BnQhvBjh6BkQh1BgiBBiQh8BeiIBhQiBBciPBiIiOBdIiQBgIiUBfIiXBgQg3Ajg1AdIhmA1QgxAWgwATIhdAfIhYAVIhVANIhRAGIhOgCIhMgHIhKgMIhJgQIhIgUIhHgWIgjgMIgkgLIgjgMIgkgNIgkgMIglgMIhKgWIhMgVIhOgSIhRgOIhUgKIgsgDIgCAAIgBAAIgBAAIgBgBIgDAAIgBAAIgCAAIgLAAIgWgBIi9AMIvqG1Qh2BQh2BfIhxBfIhtBiIhrBnIhoBqIhmBrIhjBuIhgBwIhfBwIhdBxIhbBwIhaBwIgtA4IgsA3IgrA3IgsA2IhXBrIhVBoIhWBkIhVBiIhUBcIhWBYIhVBSIhVBMIhWBGIhXA/QgsAegsAZIhZAwQguAVgtARQguASguAMIheAUIhfAKIgnABQgeAAgdgCg");
	this.shape_1.setTransform(49.0077,0.015);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-588.1,-343.5,1176.3000000000002,687.1);


(lib.shape97 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 12
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#BAD07A").ss(1.5,1,1).p("AhsClIAZgKIAXgLIAVgMIAUgNIASgPIAQgSIARgTIARgWIAQgaIAOgXIALgZIAJgZIAFgZIAEgaIABgdIAAge");
	this.shape.setTransform(13.45,-40.25);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer 11
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#AAC86A").ss(0.8,1,1).p("AhjgHIDHAP");
	this.shape_1.setTransform(27.8,-84.25);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	// Layer 10
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#BAD07A").ss(0.8,1,1).p("AiGDOQADgcAGgYQAFgaAGgWIAPgsIATgpIAWgmIAbgmIAfgmIAmglIAYgXIAWgSIAXgRIAcgR");
	this.shape_2.setTransform(33.3,-112.125);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	// Layer 9
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#BAD07A").ss(1.5,1,1).p("AjrFiIAegZIAcgXIAZgXIAYgWIAXgXIAXgZIAYgbIAZgeIAxg/IAsg7IAng5IAhg7QAQgdANgfQAOgfANghIAZhGIAXhN");
	this.shape_3.setTransform(-41.325,-85.375);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1));

	// Layer 8
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#BAD07A").ss(1.5,1,1).p("AjzE1IA0hpIA3hmIA3hhIA3hXIAzhNIAyg+IAsgsQAUgRARgGIAdgJIALgDIAJgCIAIgCIAJgBIAKgBIAMgC");
	this.shape_4.setTransform(-134.575,-68.125);

	this.timeline.addTween(cjs.Tween.get(this.shape_4).wait(1));

	// Layer 7
	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f().s("#BAD07A").ss(1.5,1,1).p("AhFCeIAWgQIATgPIARgRIAOgRQAHgIAGgKIAMgVQAGgKAFgMIALgYIAHgVIAGgVIAEgUIADgTIABgUIgBgUIgCgVIgDgX");
	this.shape_5.setTransform(-87.15,-21.75);

	this.timeline.addTween(cjs.Tween.get(this.shape_5).wait(1));

	// Layer 6
	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f().s("#AAC86A").ss(1.5,1,1).p("AiOhkIAWAYIAVAVIAUAUIAUASIAWAQIAWAQIAYAQIAdASIAaAPIAYANIAZAMIAeAM");
	this.shape_6.setTransform(-148.95,-17.625);

	this.timeline.addTween(cjs.Tween.get(this.shape_6).wait(1));

	// Layer 5
	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f().s("#98C26B").ss(1.5,1,1).p("AgZDWIASgbIAPgbIAMgaQAGgNAEgNIAHgbIAEgdIABgfIgBgfIgDgfIgEgcIgHgaIgIgYIgLgYIgNgXIgRgXIgSgY");
	this.shape_7.setTransform(-243.8,-26.625);

	this.timeline.addTween(cjs.Tween.get(this.shape_7).wait(1));

	// Layer 4
	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f().s("#98C26B").ss(1.5,1,1).p("AgSkgIANAqIAKAnIAJAmIAGAkIAEAlIACAmIABApIgBArIgDAlIgDAiIgEAgIgFAfIgHAeIgHAfIgLAgIgMAk");
	this.shape_8.setTransform(-245.275,32.625);

	this.timeline.addTween(cjs.Tween.get(this.shape_8).wait(1));

	// Layer 3
	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f().s("#98C26B").ss(1.5,1,1).p("AjflYIAdABIAaADIAZAEIAYAGIAXAHIAYAIIAZALIAaAMIAWAMQAMAGAKAFIATAMIASAMIARAOIARAPIARARIARAUQAYAdATAgQASAgAMAhQAMAiAGAiQAGAigBAjQAAAjgHAiQgHAigNAhQgNAigTAfQgTAfgZAd");
	this.shape_9.setTransform(-211.2731,32.25);

	this.timeline.addTween(cjs.Tween.get(this.shape_9).wait(1));

	// Layer 2
	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f().s("#AAC86A").ss(1.5,1,1).p("AibFxIAlgiIAhghIAeggIAaggIAZgjIAWglIAXgoIAXgtIAag6IAXg2IAQg1IANg0QAFgaADgcQADgaACgdIABg7IgChA");
	this.shape_10.setTransform(-216.1,-50.125);

	this.timeline.addTween(cjs.Tween.get(this.shape_10).wait(1));

	// Layer 1
	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f().s("#DCE3AE").ss(1,1,1).p("AxjKWIAFgGIAqg1IA9hNIBAhUIA6hQIAthBIASgeIAPgfIANgeIALgdIAKgeIAJgdIAEgOIAFgOIAJgdIAJgbIALgbIAMgZIAOgaIAQgZIAUgYIAXgWIAagWQAmgcApgTQAngTAtgMQApgMAvgFIBagGIAvAAIABAAIACABIAAAAIABAAIACAAIAFAAIACAAIACAAIABAAIACAAIAFAAIAXACIAwAEIAwAFIAvAFIAvAHIAYADIAYAEIAvAGIAvAGIAvAFIAuAFIAuACIAtABIAsgBIArgDIAqgGQArgIAlgOQAogOAkgWQAkgXAggfQAhggAdgpQAog8ArgzIAogtIAngoIAmgiIAkgcIAhgYIAfgSIAcgNIAZgJIAVgFIAJgBIAJAAIANADQAGACADAEIAFAJIgBANAxpKeIADgFIADgDAx4KvIgLAOIgFAFIAEgFIAMgOIANgQIACgBIAGgI");
	this.shape_11.setTransform(-53.95,-23.475);

	this.timeline.addTween(cjs.Tween.get(this.shape_11).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-248.9,-133.7,312,201.5);


(lib.shape96 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#9DC15A","#BED48D"],[0,1],-119.1,47.8,0,-119.1,47.8,357.1).s().p("A/yNJIDZiFIANgIIARgKIAugbICChKICrhdIDJhmQBxg2BogtQB2gyBpgkQB0goBjgXQBtgYBXgEIAfgCIAPAAIAHgBIAIAAIAHAAIABAAIAAgBIABAAIACAAIAvgCIBvgGIDIgRIFhg/IL5l0IBEgsIBDgqIBCgoIAggUIAggUIA/gnIA+gnIA7gmIA6gnIA4gnIA2goIA1gpIAygpIAvgsIAugtQAjgkAfglIgGAIIgeAiIhJBRIhbBbIhpBjIh1BmIh/BlIiFBiQhGAxhDApIgxAeIgxAdIhdA5IhaA1IhYAxIhWAuQgrAWgqAUIhVAmIhWAiIhXAdIhbAaIhdAUIhiAQIhnAKIg0ADIgEABIgBAAIgCAAIgVABIgbAAIjvgFQgngDguAEIhgANQhfASh1AmIhyAnIhzAtIhzAxIhxA0IhuA1IhnA1IhfAyIhWAvIhJApIg7AjIgsAaIgPAKIgKAHIiMBtIiIBwg");
	this.shape.setTransform(-114.6,-49.45,1,1,0,0,0,0.3,-0.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-318.4,-148.9,407.59999999999997,198.9);


(lib.shape95 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 48
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#9DC15A").ss(0.5,1,1).p("AgFAxIALhh");
	this.shape.setTransform(-106.625,-130.375);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer 47
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#9DC15A").ss(0.5,1,1).p("AAdAsIg5hX");
	this.shape_1.setTransform(-112.875,-129.125);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	// Layer 46
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#BED48D").ss(0.5,1,1).p("AgjA3IAIgDIAIgEIANgIIAGgFIAFgHIAFgGIAGgHIAGgJIAEgHIAEgIIADgIIADgRIAAgU");
	this.shape_2.setTransform(5.875,-118.25);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	// Layer 45
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#AAC86A").ss(0.3,1,1).p("AASgJIgjAT");
	this.shape_3.setTransform(-215,-145);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1));

	// Layer 44
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#AAC86A").ss(0.3,1,1).p("AANAeIgZg7");
	this.shape_4.setTransform(-214.5,-150.25);

	this.timeline.addTween(cjs.Tween.get(this.shape_4).wait(1));

	// Layer 43
	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f().s("#98C26B").ss(0.4,1,1).p("AA1gIIgKAFIgHADIgIACIgIADIgIABIgJACIgIAAIgJABIgLgBIgIgBIgJgBIgKgC");
	this.shape_5.setTransform(-192.25,-137.625);

	this.timeline.addTween(cjs.Tween.get(this.shape_5).wait(1));

	// Layer 42
	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f().s("#AAC86A").ss(0.4,1,1).p("AATA2IgBgiIgCgaIgEgVQgCgJgEgEIgFgGIgFgDIgDgBIgEgBIgDgBIgEgB");
	this.shape_6.setTransform(-188.125,-144.875);

	this.timeline.addTween(cjs.Tween.get(this.shape_6).wait(1));

	// Layer 41
	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f().s("#AAC86A").ss(0.5,1,1).p("AAVCQIAAgYIAAgUIgBgVIgBgXIgDgcIgDgaIgDgXIgFgXIgFgXIgFgYIgHgZIgIgb");
	this.shape_7.setTransform(-169.875,-134.375);

	this.timeline.addTween(cjs.Tween.get(this.shape_7).wait(1));

	// Layer 40
	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f().s("#CDDB97").ss(0.3,1,1).p("AAhBPIABgQIAAgPIgBgOIgCgNIgEgNIgFgMIgGgNIgIgNIgIgPIgKgLIgKgLIgNgL");
	this.shape_8.setTransform(-200.575,-129.625);

	this.timeline.addTween(cjs.Tween.get(this.shape_8).wait(1));

	// Layer 39
	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f().s("#9DC15A").ss(0.5,1,1).p("ABEgJIgUAGIgRAEIgSAEIgUADIgPABIgPABIgOAAIgQAA");
	this.shape_9.setTransform(-177.5,-119);

	this.timeline.addTween(cjs.Tween.get(this.shape_9).wait(1));

	// Layer 38
	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f().s("#AAC86A").ss(0.5,1,1).p("AAbBGIgTgOIgOgQIgKgSIgGgWIgDgSIgBgJIABgIIADgRIAHgR");
	this.shape_10.setTransform(-167.675,-91.5);

	this.timeline.addTween(cjs.Tween.get(this.shape_10).wait(1));

	// Layer 37
	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f().s("#BED48D").ss(0.5,1,1).p("AARBLIgMgNIgHgOIgGgOIgEgQIgDgNIgBgMIAAgMIABgKIACgMIAEgLIAFgKIAGgM");
	this.shape_11.setTransform(-185.95,-104);

	this.timeline.addTween(cjs.Tween.get(this.shape_11).wait(1));

	// Layer 36
	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f().s("#9DC15A").ss(0.5,1,1).p("AAeCWIgJgMIgIgLIgHgLIgGgLIgEgMIgFgLIgEgNIgEgOIgHgcIgEgbIgBgYIACgZIAEgZIAIgYIAKgZIAMga");
	this.shape_12.setTransform(-153.475,-121);

	this.timeline.addTween(cjs.Tween.get(this.shape_12).wait(1));

	// Layer 35
	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f().s("#9DC15A").ss(0.5,1,1).p("ABdADIgQgDIgPgBIgOgCIgNgBIgbgBIgeACIgTABIgQACIgQACIgTAE");
	this.shape_13.setTransform(-159,-103.825);

	this.timeline.addTween(cjs.Tween.get(this.shape_13).wait(1));

	// Layer 34
	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f().s("#9DC15A").ss(0.5,1,1).p("AAwgtIgPAAIgOACIgLAFIgMAIIgNAKIgFAFIgEAGIgEAGIgDAGIgDAIIgDAIIgDAHIgCAGIgCAHIgBAH");
	this.shape_14.setTransform(-151.25,-97.125);

	this.timeline.addTween(cjs.Tween.get(this.shape_14).wait(1));

	// Layer 33
	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f().s("#9DC15A").ss(0.5,1,1).p("Ah1A/IgFgUIgBgTIADgSIAIgRIAJgQIAMgMIAOgIIAPgGIARgEIARgCIATgCIAJAAIAJAAIARgBIAPABIAPACIANADIAOAFIANAGIAOAHIAOAJ");
	this.shape_15.setTransform(-134.175,-110.025);

	this.timeline.addTween(cjs.Tween.get(this.shape_15).wait(1));

	// Layer 32
	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f().s("#AAC86A").ss(0.3,1,1).p("AgdgCIA7AF");
	this.shape_16.setTransform(10.75,-133.5);

	this.timeline.addTween(cjs.Tween.get(this.shape_16).wait(1));

	// Layer 31
	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f().s("#BAD07A").ss(0.3,1,1).p("AgsBFIACgSIAEgQIAFgPIAGgNIAIgMIAJgNIAKgMIANgNIAIgHIAHgHIAIgFIAJgG");
	this.shape_17.setTransform(12.5,-142.875);

	this.timeline.addTween(cjs.Tween.get(this.shape_17).wait(1));

	// Layer 30
	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f().s("#BAD07A").ss(0.5,1,1).p("AhSB7IAWgTIASgRIARgSIASgVIAQgWIAOgUIANgSIALgUIAKgUIAJgVIAIgXIAJga");
	this.shape_18.setTransform(-12.75,-133.5);

	this.timeline.addTween(cjs.Tween.get(this.shape_18).wait(1));

	// Layer 29
	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f().s("#AAC86A").ss(0.5,1,1).p("AhQBnIARgjIASgiIATggIATgdIAQgZIARgUIAPgPIANgHIAJgDIAGgCIAFgCIAHgB");
	this.shape_19.setTransform(-43.625,-127.5);

	this.timeline.addTween(cjs.Tween.get(this.shape_19).wait(1));

	// Layer 28
	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f().s("#BED48D").ss(0.5,1,1).p("AgaA4IAJgGIAHgFIAHgGIAFgHIAGgHIAEgIIAFgJIAEgIIADgPIADgNIAAgNIgBgO");
	this.shape_20.setTransform(-28.05,-112.375);

	this.timeline.addTween(cjs.Tween.get(this.shape_20).wait(1));

	// Layer 27
	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f().s("#9DC15A").ss(0.5,1,1).p("AgvghIAOAPIAOANIAPAKIARALIAIAFIAJAFIAIADIAKAF");
	this.shape_21.setTransform(-48.25,-111.375);

	this.timeline.addTween(cjs.Tween.get(this.shape_21).wait(1));

	// Layer 26
	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f().s("#9DC15A").ss(0.5,1,1).p("AgIBHIAGgJIAFgJIAEgIIADgJIACgJIABgKQABgJAAgLIgDgTIgCgJIgDgIIgEgIIgDgIIgGgIIgGgH");
	this.shape_22.setTransform(-79.8667,-114.375);

	this.timeline.addTween(cjs.Tween.get(this.shape_22).wait(1));

	// Layer 25
	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f().s("#9DC15A").ss(0.5,1,1).p("AgFhfIAEAOIADANIADAMIACAMIABAMIABANIAAAOIAAAOIgCAXIgDAVIgEAUIgIAX");
	this.shape_23.setTransform(-80.375,-94.625);

	this.timeline.addTween(cjs.Tween.get(this.shape_23).wait(1));

	// Layer 24
	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f().s("#9DC15A").ss(0.5,1,1).p("AhKhyIAKAAIAJACIAIAAIAIADIAPAFIASAHIAGAEIAHAEIAHAEIAGAEIALAJIAMANIAOAUIAKAWIAGAWIACAXQgBAMgCAKQgCAMgEALIgLAWIgPAU");
	this.shape_24.setTransform(-69.025,-94.75);

	this.timeline.addTween(cjs.Tween.get(this.shape_24).wait(1));

	// Layer 23
	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f().s("#9DC15A").ss(0.5,1,1).p("AhMCNIAVgNIAUgOIAQgOIAQgPIAMgQIAOgSIALgUIAMgWIAIgTIAIgSIAGgSIADgRIADgSIACgSIAAgUIAAgV");
	this.shape_25.setTransform(-73.1,-120.375);

	this.timeline.addTween(cjs.Tween.get(this.shape_25).wait(1));

	// Layer 22
	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f().s("#FFFBEB").ss(1,1,1).p("AgsgbIBZA3");
	this.shape_26.setTransform(-107.5,114.25);

	this.timeline.addTween(cjs.Tween.get(this.shape_26).wait(1));

	// Layer 21
	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f().s("#FFFBEB").ss(1,1,1).p("AhohZIAIANIAJANIAJALIAJAKIAKAKIAKAJIAMAJIANAKIAMAHIAMAFIAMAEIAGABIAFADIAHACIAFABIAMAFIALAHIAMAJIALAMIAJALIAIAMIAHAP");
	this.shape_27.setTransform(-101,135);

	this.timeline.addTween(cjs.Tween.get(this.shape_27).wait(1));

	// Layer 20
	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f().s("#FFFBEB").ss(1,1,1).p("AgihhIAKAQIAIAQIAHAOIAHAOIAFAPIAGAPIAGAQIAFATIAFASIADAQIAEAQIADAU");
	this.shape_28.setTransform(-106,165.75);

	this.timeline.addTween(cjs.Tween.get(this.shape_28).wait(1));

	// Layer 19
	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f().s("#FFFBEB").ss(1,1,1).p("AA6hZIgCAMIgCALQgBALgDAJIgHAUIgFAKIgFALIgKAQIgJAOIgJANIgJALIgLAMIgMAKIgOAJIgQAK");
	this.shape_29.setTransform(-130.25,153.5);

	this.timeline.addTween(cjs.Tween.get(this.shape_29).wait(1));

	// Layer 18
	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f().s("#FFFBEB").ss(1,1,1).p("Ah/gMIAKAJIALAHIAKAHIAKAGIAMAFIALAEIAMADIAOADIAwACQAXgCAVgIQAUgIASgPQATgNAQgU");
	this.shape_30.setTransform(-98.25,101.85);

	this.timeline.addTween(cjs.Tween.get(this.shape_30).wait(1));

	// Layer 17
	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f().s("#FFFBEB").ss(1,1,1).p("ACMh3IgEAUIgGATIgHARIgIAQIgLAPIgMANIgPAMIgRAMIgOAHIgNAFIgIABIgGACIgHAAIgHABIgDABIgDAAIgGABIgOACIgOADIgOAHIgPAIIgNAJIgNAJIgLAJIgKALIgKAMIgJAMIgJAP");
	this.shape_31.setTransform(-128.5,108);

	this.timeline.addTween(cjs.Tween.get(this.shape_31).wait(1));

	// Layer 16
	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f().s("#FFFBEB").ss(1,1,1).p("AD9glIgNAIIgMAHIgMAHIgLAGIgMAFIgNAEIgNADIgOAFIgeAFIgcAAIgbgDIgMgCIgNgDIgMgDIgNgCIgOgCIgMgDIgOgCIgOAAIgfAAIgaADIgYADIgXAEIgVAEIgVAGIgWAHIgXAIIgZAK");
	this.shape_32.setTransform(-138.75,90.25);

	this.timeline.addTween(cjs.Tween.get(this.shape_32).wait(1));

	// Layer 15
	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f().s("#FFFBEB").ss(1,1,1).p("AgxgHIBjAP");
	this.shape_33.setTransform(-118,61.25);

	this.timeline.addTween(cjs.Tween.get(this.shape_33).wait(1));

	// Layer 14
	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f().s("#FFFBEB").ss(1,1,1).p("AjniQIAWATIAWAQIAUAPIAVAPIAVAMIAWANIAZAMIAbANIATAHIAUAFIATADIAVAAIAVAAIAFAAIADAAIABAAIA0gDIBxA5IAEAOIADANIABANIABAMIgBANIgBANIgDAMIgEAP");
	this.shape_34.setTransform(-87.775,104.5);

	this.timeline.addTween(cjs.Tween.get(this.shape_34).wait(1));

	// Layer 13
	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f().s("#FFFBEB").ss(1,1,1).p("ACFhwIgOATIgLAQIgMARIgNASIgGAJIgFAJIgDAEIgBAEIgDAEIgCAEIgFAHIgFAGIgHAHIgIAGIgJACIgIACIgIAAIgHAAIgEgBIgEgBIgIAAIgIAAIgJADIgSAFIgRAHIgPAKIgOAKIgLALIgLAOIgKAPIgJAS");
	this.shape_35.setTransform(-153.25,104.75);

	this.timeline.addTween(cjs.Tween.get(this.shape_35).wait(1));

	// Layer 12
	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f().s("#FFFBEB").ss(1,1,1).p("Aikg2IASAOIARALIASAKIAWAKIAPAFIAPAEIANADIAOACIAGABIAHABIAHABIAHAAIANADIARAEIAmAKIAgAIIAhAKIAlAM");
	this.shape_36.setTransform(-77.5,93.5);

	this.timeline.addTween(cjs.Tween.get(this.shape_36).wait(1));

	// Layer 11
	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f().s("#FFFBEB").ss(1,1,1).p("ABugYIggABIgcACIgdAFIgeAHIgcAHIgYAHIgWAIIgaAM");
	this.shape_37.setTransform(-132,79);

	this.timeline.addTween(cjs.Tween.get(this.shape_37).wait(1));

	// Layer 10
	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f().s("#FFFBEB").ss(1,1,1).p("AiQgTIAZgBIAWABIALAAIAMACIAZADIARADIAPAHIAIADIAGADQABAAAFADIAHADIAHAEIAGADIAPAEIAPACIARgBIAMgCIAKgDIAKgFIAJgDIAJgFIAIgGIAIgHIAJgI");
	this.shape_38.setTransform(-93,69.5);

	this.timeline.addTween(cjs.Tween.get(this.shape_38).wait(1));

	// Layer 9
	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f().s("#FFFBEB").ss(1,1,1).p("ABGA6IgGgNIgFgMIgGgLIgHgJIgIgKIgIgHIgJgJIgMgJIgJgHQgEgDgEgDIgJgFIgKgFIgKgEIgKgDIgKgCIgMgD");
	this.shape_39.setTransform(-135.5,67.75);

	this.timeline.addTween(cjs.Tween.get(this.shape_39).wait(1));

	// Layer 8
	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f().s("#FFFBEB").ss(1,1,1).p("AhrAGQAIAEAHADIANAGIAOAFIAOADIAOABIAOABIAPgBIAQgCIAPgDIAOgFIANgEIANgGIALgIIALgHIALgKIAMgL");
	this.shape_40.setTransform(-89.75,80.4);

	this.timeline.addTween(cjs.Tween.get(this.shape_40).wait(1));

	// Layer 7
	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f().s("#FFFBEB").ss(1,1,1).p("AgxhPIAAANIABAMIACALIACALIAEAKIAEAKIAFALIAHALIAHAMIAIALIAIAKIAIAIIAIAIIALAHIALAHIANAH");
	this.shape_41.setTransform(-104.5,86.5);

	this.timeline.addTween(cjs.Tween.get(this.shape_41).wait(1));

	// Layer 6
	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f().s("#FFFBEB").ss(1,1,1).p("ABYAEIgNAFIgMAFIgKADIgMADIgLABIgMAAIgZgCIgMgDIgLgDIgLgDIgJgFIgKgFIgIgFIgJgHIgKgI");
	this.shape_42.setTransform(-123.25,64.125);

	this.timeline.addTween(cjs.Tween.get(this.shape_42).wait(1));

	// Layer 5
	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f().s("#FFFBEB").ss(1,1,1).p("Ah3AIIARgIIAQgGIARgFIAPgDIAQgDIARgBIARABIATABIAPACIAOACIANADIANAEIAMAEQAGACAGADIANAGIANAI");
	this.shape_43.setTransform(-98,65.15);

	this.timeline.addTween(cjs.Tween.get(this.shape_43).wait(1));

	// Layer 4
	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f().s("#FFFBEB").ss(1,1,1).p("ABaiEIgUAcIgSAZIgTAWIgXAZIgLALIgMAJIgGADIgGAFIgDABIgDACIgFADIgLAIIgLAIIgJALIgHAOIgGALIgDALIgDAKIgCAMIgBAKIABALIABAMIADAN");
	this.shape_44.setTransform(-123.475,89.75);

	this.timeline.addTween(cjs.Tween.get(this.shape_44).wait(1));

	// Layer 3
	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f().s("#FFFBEB").ss(1,1,1).p("AhyghIASAOIARALIASAJIAWAKIAUAHIATAHIASAEIARADIATACIATAAIAUgBIAWgC");
	this.shape_45.setTransform(-99,72.425);

	this.timeline.addTween(cjs.Tween.get(this.shape_45).wait(1));

	// Layer 2
	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f().s("#FFFBEB").ss(1,1,1).p("ADfgIIgTAIIgRAGIgQAGIgQAEIgRADIgSACIgSAAIgTAAIgUgDIgQgEIgPgGIgIgDIgHgEIgHgCIgHgEIgPgGIgQgFIgTgCIgZgCIgXAAIgWACIgUADIgUAFQgKADgLAEIgWAIIgWAL");
	this.shape_46.setTransform(-138.25,71.425);

	this.timeline.addTween(cjs.Tween.get(this.shape_46).wait(1));

	// Layer 1
	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f().s("#DCE3AE").ss(1,1,1).p("AmCDvIAKgMIACgBIABgCIAOgRIApg2IAjgwIALgVIAEgKIAEgKIADgJIADgKIADgKIADgJIADgJIAEgJIAIgQIAMgRIARgOQAMgKAOgGIAcgKIAdgGIAfgCIAfABIAPABIAQACIAQACIAQACIAPACIAQACIAfAEIAfACIAdAAIAdgDIAbgHQANgFAMgHIAXgSIAVgYIAbgmIAbgdIAYgXIAWgQIAJgFIAIgEIAHgDIAGgBIAFAAIADABIACADIAAAD");
	this.shape_47.setTransform(-16.15,-113.475);

	this.timeline.addTween(cjs.Tween.get(this.shape_47).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-217.7,-154.2,241.2,330.7);


(lib.shape94 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 5
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#AAC86A","#FFFFFF"],[0,1],172.3,-107.9,172.3,107.9).s().p("AApQmIgFgPIgEgPIgEgOIgDgOIgDgPIgCgRIgCgTIAAgaIACgeIACgPIACgQIACgRIACgSIADgTIACgSIADgmIABgoIgCgoIgDgcIgDgNIgCgMIgCgMIgCgNIgDgNIgCgQQgJhHgIhxIgpBOQggBAglBoQAXh4AXhKQASg4AkhVIAJmpQhAA4gsAgIgKAIIgKAGIgJAGIgJAGIgJAGIgJAFIgUAOQg1AshCBXQA3hrA4gxIAKgJIAJgGIAIgGIAJgFIAEgDIAFgDIAIgGIAKgGIAKgIQAuglA/hGQAchYAGg6IACgeIgBgdIgDgcIgEgaIgCgNIgDgMIgCgOIgDgMIgEgbIgEgbQgDgogBgqIAChQIAHhMIAEgiIAFgiIADgSIAEgXIAEgaIAEgeIAKhCIAJhHIADAqIAFBDIAEBDIACAaIABAPQABASAAATIAAAjIgCAjIgBARIgBARIAAAQIgBAQIgBAiIABAhIAEAhIAEAYIAEAXIADAMIACAMIAFAZIAEAZIAEAbIACAcIACAdIgBApIAAASIgCASIgEAkIgDATIgDAVIgVBwIBXAzIA+BDIBgBIIh0g5Ig7gxIhIgcIgJC1IALGQIAKBEIACAaIACAYIAAAWIABAWIgBAXIgBAWIgCAYIgBAbIgDAWIgCATIgEAQIgBAIIgCAJIgEARIgDAUIgCAZIgCAgIAAATIgBARIgBAfIABAgIABAjg");
	this.shape.setTransform(-115.025,86.15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer 4
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#9DC15A","#BED48D"],[0,1],-9.4,-27.9,0,-9.4,-27.9,159.9).s().p("AhJPqIgGgTIgEgRIgDgQIgDgPIgBgIIgBgJIgEgRIgDgUIgLg8IgFg1IAAguIABgWIACgUIACgVIACgUIACgUIACgUIACgUIABgWQAAgXgBgXIgDgvIgFgqIgFgoIgDgTIgCgTIgFgmIgEgoIgCgrIgBguIAAgjIABggIABgeIACgdIACgdIADgdIAEggIAFgjIAAgYIAAgWIAAgUIAAgSIgBgQIgCgOIgDgOIgDgMIgEgMIgGgMIgHgLIgJgMIgLgMIgMgNIgPgOIgQgPIgKgHIgNgHIgQgJIgSgJIgVgKIgYgLIgYgMIgagMIg3gaIg2gcQgdgPgXgPQgagQgUgQIgkgdIgfgdIgegeIgPgRIgRgTIgMgOIgKgOIgJgNIgEgGIgEgHIgJgNIgKgMIgKgOIgNgNIgYgXIgYgUIgXgSIgYgPQgMgIgNgGIgagMIgdgLIgggKIgXgGIgUgDIgUgDIgTgBIgDAAIgCAAIgPgBIgTgBIgsgEIgggGIgkgGIglgHIgjgHIgygLQgJgDgBgBIAFgCIASAAIAWACIAXAEIAZAEIANADIANADIAcAFIAcAFIAeAEIAVACIAVABIATABIAJAAIAEAAIADAAIABAAIABAAIACABIAHAAIAJAAIATACIApAIIAgAJIAeAKIAbALIAZANIAZAOIAYARIAYATIAaAWIAOAOIANAOIALAOIAKAOIAFAHIAFAHIALAPIAMAOIANAQIAJAKIAIAJIAQARIAPAQIAPAPIAPAPIAQAOIASAPIAVARQAOAKAXANIAwAbIA3AbIA6AcIAcANIAbAMIAZAMIAWAKIAUAKIAQAIIAMAHIAHAFIALAKIAMALIAMAKIAMALIALALIAKALIAJAKIAHALIADgXIADgVIAEgVIAEgTIACgKIACgKIAEgVIADgWIADgYIAFgwIAEgrIACgqIABgxIhGmhIAQA7IASBCIASBEIARBDIAPA9IALAzIAHAmQACAPgBAFIgBAHIgBAPIgBAVIgBAYIgBAcIgBAdIgFA4IgFArIgGAmIgGAlIgIAqIAQgcIAPgYIAOgWIAOgTIANgRIAPgOIAPgNIARgLIAKgGIAPgJIAsgZIA5gfIBDgiIBIghIBKgcQAngOAhgHIBCgKIAwgCIAXgBIADAAIAAAAIABAAIADAAIABAAIBdgFICOgeIAsgTQAXgKAZgNIAzgeQAbgPAfgUIAWgPIAXgOIAVgOIAWgOIApgbIAngcIAlgcIAigdIAfgfIAcggIgSAWIgYAaIgeAfIgjAhIgnAiIgqAiIgtAgIgtAeIghAUIgfATIgeARIgdARIgdAPIgcAOIgdANIgcALIgeAKIgeAJIgfAGIggAGIgjADIgSABIgBAAIgCAAIgBAAIgFABIgJAAQgmABgpgDIg9AFIhHASIhMAcQgkAPgoATIhHAjIg8AhIgZANIgTAMIgPAJIgIAFIgnAhIgfAjIgWAlIgSAmIgLAkIgIAiIgEAeIgBAZIAAAdIgBAgIgCAkIgBARIgBATIgCAoIgCApIgBArIAAAsIACAxIADAsIAEApIACAUIACAUIACAUIACAUIADApIACAtIAAAwQgBAUgDATIgCARIgDAQIgDAPIgDAOIgCAHIgCAIIgDAOIgEAPIgDAQIgFAkIgCArIABA3IACA3IAEAsIACAVIADAWIADAXIADAcg");
	this.shape_1.setTransform(-102.575,-57.625);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	// Layer 3
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#CDDB97").ss(1,1,1).p("AmLj/QA+gPBOARIAUAFIAUAEIASAEIARAFIARAGIARAHIARAIIASALIAXAPIATAPIASAQIAPARIAOARIANAUIAMAVIANAYIAMAZIAKAXIAIAWIAEANIAEAOIABAHIABAIIAAADIAAAEIABADIAAAEIABAGIABAHIADAGIAEAHIAIAHIAJAEIAKABIAFAAIADAAIACAAIAGAAIAFgBIAMAAIALABIAMADQAMAEALAIIAJAHIAJAIIAIAJIAHAJIAGAKIAHAKIADAFIADAFIAGAKIAHAJIAHAKIAJAJIAJAJQAKAJAMAGQANAIAOAEIAZAFIAVAAIARgEIAMgEIAFgCIACAAIABgBIACgBIAAAAIAAABIgBABIgDAD");
	this.shape_2.setTransform(-188.875,-117.8961);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	// Layer 2
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.lf(["#BED48D","#82AD49"],[0,1],-228.3,46.6,-197.5,122.8).s().p("AEQEvIgwgKIgPgFIgRgHIgTgKIgTgLQgVgMgVgPIgrghIgogmIgigpQgQgVgLgVQgLgXgFgUQgLgwgRgqQgQgogVgiQgTgfgYgbQgXgYgagUIgygfQgYgMgagIIgwgMIgWgCIgKgBIgKAAQA+gPBOASIAUAEIAUAEIASAFIARAFIARAFIARAHIARAJIASALIAXAPIATAPIASAPIAPARIAOASIANATIAMAWIANAYIAMAYIAKAXIAIAXIAEANIAEAOIABAHIABAHIAAAEIAAADIABAEIAAADIABAHIABAGIADAHIAEAGIAIAHIAJAEIAKACIAFAAIADAAIACAAIAGgBIAFAAIAMgBIALABIAMADQAMAFALAHIAJAHIAJAJIAIAIIAHAKIAGAJIAHAKIADAFIADAFIAGAKIAHAKIAHAKIAJAJIAJAIQAKAJAMAHQANAHAOAEIAZAFIAVAAIARgDIAMgEIAFgCIACgBIABgBIACAAIAAAAIAAAAIgBACIgDADIgFAGIgFAIIgEAIIgCAFIgCAEIgFAJIgFAJIgGAJIgHAIIgIAHIgKAGQgLAGgPACIgRABIgSgBg");
	this.shape_3.setTransform(-188.875,-113.8086);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1));

	// Layer 1
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.lf(["#CDDB97","#AAC86A"],[0,1],-248,62.2,-206.7,147).s().p("ADxFLIgVgDIgXgHIgbgJIgcgNIgegPIgfgRIgegSIgfgVIgbgVIgbgWIgZgXIgVgXIgRgYIgNgWIgIgWQgVhdgtg9Qgng1g5gdQgZgNgcgIIg0gLIgZgDIgYgCIgBAAIAAAAIgCAAIgBAAIgDAAIgBAAIgDgBIgLAAIgVAAIghgCIgYgGIgJgFIgJgFIgHgFIgGgGIgGgGIgGgHIgDgDIgDgEIgGgGIgHgHIgHgGIgJgGIgKgGIA/gIIAbgFIAZgFIAWgFIAWgFIATgFIATgEIATgEIASgDIASgCIATgBIAUAAIAFAAIABAAIABAAIABAAIACAAIALABIAXACIAZAEIATAEIARAFIAQAFIAQAFIAHADIAIADIAQAFIARAFIATAFIAiAFIAhACIAPAAIACAAIACgBIAEAAIABAAIACAAIACAAIACAAIAegCIB6AQQANAFAJAGIAJAGIAIAGIAGAGIAGAGIAGAHIAGAHIAHAHIAHAHIATAPIAbAPIAlARIAKAKIAJASIAEALIADAMIADANIADAOIADANIADANIAEAMIADAMIAHASIADAGIAFADIATAHIAXAEIANACIAMABIANABIAOAAIANABIAOABIANABIANACIAZAFIAXAJIAqAXQASALALAKQAKAKADAIQADAIgEAHQgEAGgMAFQgNAFgTADIgwAEQgdABgjgBIgJADIgKACIgJACIgJADIgKADIgJADIgRAJIgKAHIgIAIIgGAJIgGAJQgEALgBANIAAAfIgIAOIgJAOIgKANIgLAMQgMAMgOAHQgOAHgRADg");
	this.shape_4.setTransform(-180.7357,-123.125);

	this.timeline.addTween(cjs.Tween.get(this.shape_4).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-243,-160,274.9,354.1);


(lib.shape22Down = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AADAGIAAA3Ig8g9IA8g8IAAA1IA3g1IAAB5g");
	this.shape.setTransform(-1.25,0.075);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-7,-6,11.5,12.2);


(lib.shape21DownHit = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#66CCFF").s().p("AhUBVQgjgjAAgyQAAgxAjgjQAjgjAxAAQAyAAAjAjQAjAjAAAxQAAAygjAjQgjAjgyAAQgxAAgjgjg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-12,-12,24,24);


(lib.shape19Over = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#33CCFF").s().p("AmZBpIAAjRIMzAAIAADRg");
	this.shape.setTransform(-0.925,-20.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer 2
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AADAGIAAA3Ig8g9IA8g8IAAA1IA3g1IAAB5g");
	this.shape_1.setTransform(-1.25,0.075);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	// Layer 1
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#66CCFF").s().p("AhUBVQgjgjAAgyQAAgxAjgjQAjgjAxAAQAyAAAjAjQAjAjAAAxQAAAygjAjQgjAjgyAAQgxAAgjgjg");

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-41.9,-31,82,43);


(lib.shape18Up = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AADAGIAAA3Ig8g9IA8g8IAAA1IA3g1IAAB5g");
	this.shape.setTransform(-1.25,0.075);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer 1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("AhFBHQgegdAAgqQAAgoAegdQAdgeAoAAQAqAAAdAeQAdAdAAAoQAAAqgdAdQgdAdgqAAQgoAAgdgdg");

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-10,-10,20,20);


(lib.shape16Down = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgDAGIg2A3IAAh5IA2A1IAAg1IA9A8Ig9A9g");
	this.shape.setTransform(1.25,0.075);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-4.5,-6,11.5,12.2);


(lib.shape15DownHit = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#33CCFF").s().p("AhFBHQgegdAAgqQAAgoAegdQAdgeAoAAQAqAAAdAeQAdAdAAAoQAAAqgdAdQgdAdgqAAQgoAAgdgdg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-10,-10,20,20);


(lib.shape13Over = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#33CCFF").s().p("An3BpIAAjRIPvAAIAADRg");
	this.shape.setTransform(-33.325,-20.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer 2
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AgDAGIg2A3IAAh5IA2A1IAAg1IA9A8Ig9A9g");
	this.shape_1.setTransform(1.25,0.075);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	// Layer 1
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#33CCFF").s().p("AhUBVQgjgjAAgyQAAgxAjgjQAjgjAxAAQAyAAAjAjQAjAjAAAxQAAAygjAjQgjAjgyAAQgxAAgjgjg");

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-83.7,-31,100.80000000000001,43);


(lib.shape12Up = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgDAGIg2A3IAAh5IA2A1IAAg1IA9A8Ig9A9g");
	this.shape.setTransform(1.25,0.075);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer 1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#333333").s().p("AhFBHQgegdAAgqQAAgoAegdQAdgeAoAAQAqAAAdAeQAdAdAAAoQAAAqgdAdQgdAdgqAAQgoAAgdgdg");

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-10,-10,20,20);


(lib.shape10 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFCC00").s().p("AhiBkQgpgqAAg6QAAg5ApgpQApgpA5AAQA6AAAqApQAoApAAA5QAAA6goAqQgqAog6AAQg5AAgpgog");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-14,-14,28,28);


(lib.shape6 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#BED48D","#82AD49"],[0,1],-222.7,41.6,-216.1,68.1).s().p("Al3DfIAEgFIAKgNIAqg2IAjgwIAKgVIAIgTIAEgKIADgJIADgKIADgJIADgKIADgJIAJgQIAMgQIARgPQAMgKAOgGIAcgKIAdgGIAegCIAfABIAQACIAQABIAQACIAQACIAOADIAQACIAgADIAeACIAeAAIAcgDIAbgHIAZgMIAXgSIAVgYQANgUAQgSQAOgQAPgNIAOgNIAOgKIAMgIIAMgGIAKgEIAIgCIAGAAIAEABIABAFIgCAGIgEAIIgIAKIgUAbIgJANIgIAMIgHAMIgHAMIgGALIgHAMIgIAMIgIALIgTAWIgYAXIggAXIgYAMIgWALIgVAIIgUAEIgTADIgTABIgTABIgKAAIgKAAIgKAAIgKAAIgVAAIgVABIgYADIgaAFIgcAHQggAJghAOIgfAOIgeAPIgfASIgeATIgcAVIgaAVIgYAXIgRATIgGAIIgGAHg");
	this.shape.setTransform(284.025,86.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(245.7,63.5,76.69999999999999,46.5);


(lib.shape4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#DCE3AE","#AAC86A"],[0,1],-169.6,-165.4,-227.9,-60.3).s().p("AmjF+IgzgFIglgGIgPgDIgMgFIgKgFIgIgFIgHgGIgFgHIgEgIIgEgJIgDgKIgDgLIgBgGIgCgGIgDgNQgPg6A8hXIgCgHIgDgGIgFgEIgGgEIgDgBIgEgCIgGgEIgHgFIgFgFQgNgRgEgTQgDgSAGgTQAFgRAMgSQAKgRAQgTIAQgRIARgRIARgQIARgQIAIgHIAIgHIAPgOIANgMIALgLQAMgOAOgJIAOgHQAHgDAHgBIAPgDIAPgBIAQAAIARABIAQACIASACIAIACIAJABIASACIASACIASACIATAAIATgBIAjgEIAggBIAPgBIABAAIABAAIABAAIAqgCIB6gWIAcgLQANgGAMgHIAMgHIALgHIAKgHIAGgEIAFgDIALgIIAKgHIAXgNIAZgLIAdgJIAfgGIAPAAIAHAAIAIAAIAOACIAOACIANACIAHABIAHABIANACIAOACIAOABIANABIAHAAIAIgBIAOgCIAegIIAPgGIAMgFIAMgGIAMgGIAKgHIALgIIAMgIIALgKQgJAngNAiQgNAigQAeQgQAegTAbIgqAzIgvAvIgaAWIgbAVIgdAWIgeAVIggAUIghAVIgYANIgVAIIgTAEIgSAAIgQgCIgQgEIgIgCIgIgDIgIgDIgIgCIgIgDIgJgCIgRgEIgUgBIgVABIgXAFIgZAJQgdAMghAXIgaATIgZAVIgXAYIgXAYIgVAZIgUAZIgKAMIgKAMIgKANIgKALIgTAXIgSAVIgTATIgTAQIgUANIgUAKIgUAGIgLABg");
	this.shape.setTransform(272.4971,81.825);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(212.6,43.7,119.79999999999998,76.3);


(lib.shape3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#BED48D").s().p("AAODKIgJgKIgIgJIgRgSIgPgTIgNgSIgLgUIgJgVIgGgXIgDgbIgBgbIABgaIADgbIACgOIACgOIACgPIACgPIAEghIAEglIADgrIAUAoIATAgIARAcIAIANIAIAMIAIAMIAHALIAMAXIALAYIAJAZQAOAxABAnQABARgCAQIgFAaIgHAVIgEAJIgEAIIgCAEIgCADIgDAGIgCAGIgCAFg");
	this.shape.setTransform(-110.32,-138.525);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer 2
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#AAC86A").s().p("AgPBVIAfjcIgMEPg");
	this.shape_1.setTransform(-103.85,-147.525);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	// Layer 1
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#CDDB97").s().p("AgqDQIgEgHIgEgGIgDgHIgEgHIgDgIIgDgJIgDgLIgGgjIgDgiIABgQIABgRIACgRIADgTIAGgbIAJgaIALgZIAGgNIAGgNIAHgNIAIgOIAHgOIAHgPIANgiIAPglIAJAoIAEASIAGARIAEAPIAFAQIAFAOIAEAOIAEANIADAOIADAOIABAOIAAAeIgEAiIgFAaIgHAXIgHAVIgJAVIgKATIgMAUIgOATIgPATIgfAMg");
	this.shape_2.setTransform(-104.75,-139.45);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-118.2,-161.1,21,44.099999999999994);


(lib.shape2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#C6EAF4","#FFFFFF"],[0,1],-145,-127.5,-145,127.5).s().p("A/PT7MAAAgn1MA+fAAAMAAAAn1g");
	this.shape.setTransform(200,127.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,400,255);


(lib.shape1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#000000","#877941"],[0,1],-107.2,-56.5,0,-107.2,-56.5,373.9).s().p("Egu3ALVIAA2pMBdvAAAIAAWpg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-300,-72.5,600,145);


(lib.butten_back_g_d2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 5
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["rgba(255,255,255,0)","#FFFFFF"],[0.792,1],7.7,0.4,0,7.7,0.4,15.5).s().p("AgfBxQgtgtAAhAQAAg/AtgtQArgsBAAAIAAAUIABAAQgrAIghAhQgsAtABA/QgBA/AsAtIAZAUQgfgLgagZg");
	this.shape.setTransform(-8.725,-1.375);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["rgba(255,255,255,0)","#FFFFFF"],[0.792,1],-4.2,14.1,0,-4.2,14.1,15.5).s().p("AgIAEIggADIgBAAIAAgSIABAAQAuAAAkAYQgYgJgaAAg");
	this.shape_1.setTransform(3.075,-15.05);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Layer 4
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.lf(["rgba(0,0,0,0.251)","rgba(0,0,0,0.498)"],[0,1],9.2,-17.8,9.2,17.8).s().p("AghB+Qg0g0AAhKQAAhJA0g0QAxgzBGgCIAAAaQg8ABgpArQgtAtAAA/QAABAAtAsQApArA8ACIAAAaQhGgDgxgyg");
	this.shape_2.setTransform(-10.275,-0.95);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.lf(["rgba(0,0,0,0.251)","rgba(0,0,0,0.498)"],[0,1],-8.9,-17.8,-8.9,17.8).s().p("AhYCzIAAgaIAGAAQA8gCApgrQAtgsAAhAQAAg/gtgtQgqgsg+AAIgDAAIAAgaIAGAAQBGACAxAzQA0A0AABJQAABKg0A0QgxAyhGADg");
	this.shape_3.setTransform(7.25,-0.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2}]}).wait(1));

	// Layer 3
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.rf(["rgba(0,0,0,0)","rgba(0,0,0,0.451)"],[0.549,1],6,-4.2,0,6,-4.2,21.3).s().p("AAJCHIgXgUQgtgtABhAQgBg/AtgsQAfggAqgJIAADXIABAAIAABGQgbAAgYgIg");
	this.shape_4.setTransform(-6.4003,4.625);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.rf(["rgba(0,0,0,0)","rgba(0,0,0,0.451)"],[0.549,1],-7.6,-4,0,-7.6,-4,21.3).s().p("AhLCRIAAhGIgBAAIAAjXIAigEQAbAAAXAIIAYAUQAtAtAABAQAAA/gtAtQgrAsg/AAg");
	this.shape_5.setTransform(7.175,4.425);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4}]}).wait(1));

	// Layer 2
	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#CCCCCC").s().p("Ah0B2QgwgxAAhEQAAhEAwgxQAwgxBEAAQBEAAAwAxQAxAxAABEQAABEgxAxQgwAwhEAAQhEAAgwgwg");
	this.shape_6.setTransform(-1.175,-1.175);

	this.timeline.addTween(cjs.Tween.get(this.shape_6).wait(1));

	// Layer 1
	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.lf(["rgba(255,255,255,0.298)","rgba(0,0,0,0.298)"],[0,1],10,19.9,10,-19.9).s().p("AgoCNQg6g6AAhTQAAhSA6g6QA5g6BSAAIAAGNQhSAAg5g6g");
	this.shape_7.setTransform(-11.05,-0.975);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.lf(["rgba(255,255,255,0.298)","rgba(0,0,0,0.298)"],[0,1],-9.9,19.9,-9.9,-19.9).s().p("AhjDHIAAmNIABAAQBTAAA5A6QA5A6AABSQAABTg5A6Qg5A6hTAAg");
	this.shape_8.setTransform(8.8,-0.975);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_8},{t:this.shape_7}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-20.9,-20.9,39.7,39.9);


(lib.butten_back_g_d1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.682)").s().p("AAAD5QhmAAhIhJQhJhJAAhmQAAhnBJhJQBIhIBmgBIAAAAQBnAABIBJQBJBJAABnQAABmhJBJQhIBJhnAAg");
	this.shape.setTransform(-0.025,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-24.8,-24.9,49.6,49.8);


(lib.butten_back_g_d = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.2)").s().p("AAAD5QhqgBhNhIQhMhJABhnQgBhmBMhKQBNhIBqAAIABAAQBrAABMBIQBMBKgBBmQABBnhMBJQhMBIhrABg");
	this.shape.setTransform(0,0.95);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-25.9,-23.9,51.9,49.8);


(lib.ZapfDingbats_129_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("ABPAtIiEAAIAAhZICEAAIAAg1IB0BhIh0BigAhqAtIAAhZIAnAAIAABZgAiVAtIAAhZIAYAAIAABZgAjDAtIAAhZIANAAIAABZg");
	this.shape_1.setTransform(21.35,-17.7);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(1.8,-27.5,39.1,19.6);


(lib.shape146_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#BABABA").s().p("AgeGoQhdgKgxhRIgUgCQgpAkg0gGQg2gGgggwQgqAQgqgEQhEgIgug0QgtgyAAhFIABgUQAHhEAxgsQAxgsBDgDQAIgdASghQgmg2AAhAIABgXQAKhUBCg2QBDg1BUAKQBDAIAyAvQA7gpBDAIQAhADAhASQBXgyBiALQB9AOBQBkQBCBTAABqIgCAjQgFArgTArQAvAdAbAwQAbAwAAA2IgBAYQgJBVhEA2QhEA2hWgKQgzgGguggQg3AyhHgJQgXgCgZgLQg2AshAAAIgYgBgAiaEvIAEAHQAoBLBTAJQBJAIA1gxIAIgIIAKAFQAUAMAaACQBCAIAtgwIAKgLIALAJQApAiAzAFQBJAJA6guQA6gvAIhJQAHg3gbgxQgagxgygaIgNgGIAHgOQAVgqAFgvQANhxhHhZQhHhahxgNQhegKhQAxIgHAEIgIgEQgdgRghgFQhBgGgyAoIgLAJIgJgKQgsgvhAgHQhIgIg5AtQg5AugIBIQgIBHAsA4IAGAIIgFAJQgWAkgJAlIgDANIgMgBQg5gCgtAmQgsAngHA5QgGA9AmAxQAnAxA+AHQApAFAngSIANgGIAGAMQAXArAvAGQArAEAggeIAFgFg");
	this.shape_3.setTransform(64.525,45.55);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#E6E6E6").s().p("AgbGKQhTgJgohLIgEgHIgwgEIgFAGQggAegrgEQgvgGgXgrIgGgNIgNAHQgnARgpgEQg+gHgngxQgmgxAGg9QAHg6AsgmQAtgmA5ACIAMAAIADgMQAJglAWgkIAFgJIgGgIQgsg4AIhIQAIhIA5gtQA5gtBIAIQBAAHAsAuIAJAKIALgIQAygpBBAHQAhAEAdARIAIAFIAHgFQBQgwBeAKQBxANBHBZQBHBagNBxQgFAvgVAqIgHANIANAHQAyAZAaAyQAbAxgHA3QgIBJg6AuQg6AuhJgIQgzgGgpghIgLgJIgKAKQgtAwhCgHQgagDgUgLIgKgFIgIAHQgtArg9AAIgUgBgAjpAIQA5AGAiAuQgjAhgGAxQgGA3AiAsQAjArA3AGQA3AHAqgjQAsgiAGg3QAGg3gigsQgjgrg2gGQghgEgdALQA5gkBIAIQA0AGApAcQAVg7A2giQA3gjBBAHIAaAFQgmhLhVgKQhNgIg2A3QAEgogZgeQgZgfgogFIggACQAigYAwAFQA8AHAgA1QA4glBDAHQAyAGAoAeQAEhBgqgzQgqgyhCgIQhcgKg4BJQgSgpgtgGQgegDgZAUQgZATgEAgQgEAjAXAZIgDACQgfAZgFAoQgBANACAPIgBABQghhDhJgJQg3gGgrAjQgsAigGA3IAAAJQghAdgFArIAAASQgTgMgVgCQgogFgfAZQggAZgEAoQgFAoAZAfQAZAfAoAFQAlAEAcgUQAFALAIAKQAXAdAmAEQAlAFAegYQAdgXAEgmQAFglgYgeQgXgdgmgEQglgFgeAYIgPAPQALgoAigcQAlgdAuAAIAQABgADTAJQgoAfgFAyQgGAzAfAoQAgAnAyAGQAzAFAngfIATgSQAKAGAMABQAYADATgQQAUgPADgZQACgYgPgUQgQgTgYgDIgMAAQgHgXgPgTQgggngygFIgPgBQgqAAghAagAlIlUQgmAegGAwQgFAyAgAmQA8hRBkAMQAWACAXAJIAAgDQAGgwgfgmQgegmgwgFIgOgBQgnAAggAZg");
	this.shape_4.setTransform(64.5171,45.5698);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AghHGQhggLg5hPQgwAig2gHQg3gGgmgsQgpAMgkgEQhQgJg1g8Qg1g8AAhQIABgYQAIhIAygyQAygyBHgKIAPghQgig5AAg+IABgbQALhhBNg9QBMg8BhAKQA+AIA1AoQA+ghBCAHQAcAEAhAOQBagtBkAKQCKAQBWBsQBJBcAAB0IgCAnQgDAdgPArQBfBHAAB3IgBAaQgLBihOA+QhNA9higLQgxgGgrgaQg9ArhHgIQgTgCgVgIQg7AphCAAIgYgBgAisFNQAxBRBdAKQBPAKA/g1QAZALAXACQBHAJA3gyQAuAgAzAGQBWAKBEg2QBEg2AJhVIABgXQAAg3gbgwQgbgwgvgcQATgsAFgrIACgjQAAhqhChTQhQhjh9gOQhigMhXAyQghgRghgEQhDgIg7ApQgygvhDgIQhUgJhDA1QhCA1gKBUIgBAYQAAA/AmA3QgSAggIAeQhDACgxAsQgxAtgHBDIgBAUQAABFAtAzQAuAzBEAIQAqAFAqgRQAgAwA2AGQA0AGApgkgAhBEjQg3gHgjgrQgigrAGg3QAGgyAjggQgigug5gHQg3gGgsAjQgiAbgLApIAPgQQAegXAlAEQAmAEAXAeQAYAdgFAmQgEAlgdAYQgeAXglgEQgmgEgXgeQgIgKgFgKQgcAUglgFQgogEgZggQgZgfAFgoQAEgnAggZQAfgZAoAEQAVACATAMIAAgSQAFgrAhgdIAAgIQAGg3AsgjQArgjA3AHQBJAIAhBDIABgBQgCgOABgOQAFgoAfgZIADgCQgXgYAEgjQAEggAZgUQAZgUAeAEQAtAFASAqQA4hJBcAKQBCAHAqAzQAqAygEBCQgogegygGQhDgIg4AmQggg1g8gHQgwgGgiAZIAggCQAoAEAZAfQAZAfgEAnQA2g3BNAJQBVAKAmBLIgagFQhBgIg3AjQg2AjgVA7Qgpgdg0gGQhIgHg5AkQAdgMAhAEQA2AGAjAsQAiArgGA3QgGA3gsAjQgjAdgtAAIgRgBgAERDiQgygFgggoQgfgoAGgyQAFgyAoggQAngeAzAFQAyAGAgAmQAPAUAHAXIAMAAQAYACAQAUQAPATgCAZQgDAZgUAPQgTAPgYgDQgMgBgKgFIgTARQghAbgqAAIgPgBgAl0kFQAGgwAmgeQAlgeAwAFQAwAGAeAlQAfAmgGAwIAAADQgXgJgWgCQhkgLg8BQQggglAFgyg");
	this.shape_5.setTransform(64.525,45.5422);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,129.1,91.1);


(lib.shape113_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("rgba(1,1,1,0)").s().p("Eg4gAwUMAAAhgnMBxBAAAMAAABgng");
	this.shape_2.setTransform(360.35,292.275);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1.3,-16.9,723.4,618.4);


(lib.shape93 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#E19562").s().p("AgwCzIgPgDQgDAAgEgKQgEgLgBgNIgCgSIAAgQIgEhFIgEhnIgDhAIAHgJIAAABIADgCQBJhQBbBJIADAiQADA5gNA6QgNA7gaAuQgaAtgMANQgMANgNABg");
	this.shape.setTransform(-0.2129,0.446);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AguCsQgQgFgLgHQgMgIgFgKIgFgRIgDgiIgCg1IgEhDIgChIIABglIAPgQIADBAIAFBmIADBGIAAAPIACASQABAOAEAKQAEAKAEABIAOADIAZACQANgBAMgNQAMgOAagtQAbgtANg6QAMg8gDg5IgDgiIAXAUIgCABIgCBGIgGAwQgSBEgVAoIgfA6QgLASgJAGIgOAKIgJADIgcADg");
	this.shape_1.setTransform(-0.05,3.075);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-10.7,-17.6,21.299999999999997,38);


(lib.shape92 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#E19562").s().p("AgqBoQgbgRgLgeQgKgcAAggIAAgCIABhUIA+gDQAtgJAxgRIAAAAQAMAfAFAlIAGBEQABAegJAXIgIAOIgKAKQgWAVgdADIgHAAQgaAAgWgPg");
	this.shape.setTransform(3.8048,19.6608);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#DC8145").s().p("AhOAEIALgBIA7gJQAmgHAjgPIACgBIAMAeQgxARgtAJIg+ADg");
	this.shape_1.setTransform(2.575,7.675);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#5A8E24").s().p("AhlCvIg2jLQARigBmAMIABAAIAAAAQAiAWAYAdQAbAjAUAoIAsBVIAqBQIgSAKQglAUgrAOIhWATg");
	this.shape_2.setTransform(-0.2,-11.5419);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AgCEzQgbgNgQgaQgSgagGgdIgFggIAAgBIgBgiIgCg9IgBgZIgDABIgwgEIgkjfIA3DLIBJADIBVgTQAsgOAkgTIASgKIgqhQIgshWQgUgogbgjQgYgdghgWQAsAJAeAnQAfAmAXArIAvBeIAcA8IABABIAEAKIACAEIg/AhIACAGIAJAdIAKAqIAJA0QAFAjgBASQAAATgGAUQgGAUgIAKIgJANQgUAYgfAHQgMADgLAAQgTAAgRgIgABTAZQgjAPgnAHIg6AKIgLABIABAaIAABUIAAACQAAAhAKAcQAKAeAbARQAYARAfgCQAegDAVgVIALgKIAHgOQAKgXgBgeIgHhFQgFglgMgfIAAAAIgMgfgAgtk6IAAAAIAAAAIABAAg");
	this.shape_3.setTransform(0.775,2.2524);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-15.8,-29.3,33.2,63.099999999999994);


(lib.shape91 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AggADIgMgHQAuAMAqgUIgHAHQgSASgTAAQgPAAgRgKg");
	this.shape.setTransform(192.65,302.1597);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer 1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AiNASIAAgHIAOAEIBNAHIBmgIQA0gKAegRIgKgSIAFADIASANIAZAOIgfgDQg3AYgwAHIhpAGQgqgCgggNgAijAHIAAAAIgIgFIAeAJIAAAHgAiNALg");
	this.shape_1.setTransform(193.675,293.55);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(176.5,290.3,34.400000000000006,13.199999999999989);


(lib.shape90 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 12
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#DB7860").s().p("AkSA+QgagDgTgTQgUgTAAgVQAAgXAUgOQATgOAaAEQAbADATATQATATAAAWQAAAWgTAOQgPALgUAAIgLgBgADJAoQgYgNAAgXQAAgWAYgTQAYgUAhgEQAigFAYANQAYANAAAXQAAAVgYAUQgYATgiAFIgRABQgXAAgRgJg");
	this.shape.setTransform(192.675,285.5515);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer 11
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AgIB6QgvgEgTgPQgTgPgGgSQgIgZADggQAEg4AageQAYgXAegEQA8gDAgA0IAKAPIAIAYQAMAhACAhIgDA6IAFADIgJAFIgZACQgPABgTAAQgVAAgZgBgABEBxIATgCIACgpIgBgCIgCgMQgBgrgSghIgFgOIgLgNQgJgLgGgCQgngbgoAhIgLAKQgKAQgHASQgLAZADAeQACAbAJASQAKARA4AEIA3ACQgBAAAAAAQgBAAABAAQAAAAAAAAQABAAABAAIALgBgAAjg3IABAAIAAAAgAhAhyQAbgPAhAMQg6AEgjAuQAEggAdgPg");
	this.shape_1.setTransform(168.0702,267.2447);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#E19562").s().p("AgoC1IgIgDQgagJgOgbIgOgtQgLg5AAgpQAAgUADgTIABgyQAAgKADgMIAGgWQADgPAGgNQAIgQAUgBQADgDADAAIA9AEQARACAZAOQAhASAWAfQALAPACAlIgBBrIgCAOIgBAeIgBAFIgQAhIgYAdQgZAYgeACIgegBIgBABgAgWiGQgeAFgYAWQgaAfgEA4QgCAfAIAaQAFARATAPQATAQAwADQAuAEAhgDIAagDIAIgEIgFgEIADg5QgCghgLghIgJgYIgJgPQgfgyg4AAIgGAAgAhCiTQgcAPgFAgQAkguA5gFQgOgFgNAAQgRAAgQAJg");
	this.shape_2.setTransform(168.225,270.575);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	// Layer 10
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AAxAyQhxgNhQhWQCiAqB/ABQgKA4hJAAIgNAAg");
	this.shape_3.setTransform(217.3163,241.6821,1,0.7861,0,-165.0005,14.9992);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("Agpg4QAPgIASAAQBDABAtAuQh9gPhSBhQAPhiAvgXg");
	this.shape_4.setTransform(164.975,242.575);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3}]}).wait(1));

	// Layer 9
	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("Ah9CHIgNAAIAAgBIAMgHQgOiSBDhDQAxgnA7ANQA8AMAdA4QAPAjAAAxQgBAygaAWQgMALhUALIh5AFgAhHgzQg8A5AYB2IBAAEQA1gBBbgWQAlhzhNgtQgjgagfAAQgjAAgfAegAAnh3IgjgFQgjADglAKQAegVAigGIARABQAeABAbAPQAOAJAJAOQgagOgcgHg");
	this.shape_5.setTransform(212.7,265.2);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#E19562").s().p("AhtCxQg2g3AAgmQAAgHADgZIAEgoIgGh1QAAgpAKgTQAPgdAygfQAXgPA1AHQAxAGASASQAaAMAOASIAUAgQAQAZAJAkIAMA+IALB5QAABIg5AmQgsAeg1AAQg8AAg7g8gAhah6QhDBDAOCSIgLAHIAAABIAMAAIAVAEIB5gFQBTgLANgLQAagWABgyQAAgxgQgjQgdg4g8gMQgOgEgNAAQgrAAgmAegABNiGQgJgPgPgIQgagPgdgBIgSgBQgiAGgeAVQAlgKAkgDIAiAFQAcAHAaAOIAAAAg");
	this.shape_6.setTransform(214.35,268.8494);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5}]}).wait(1));

	// Layer 8
	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#000000").s().p("AgQBTQgRgDgHgbQgIgbAHgiQAIgiARgWQAQgWARADQASAEAHAbQAHAbgHAhQgHAjgSAWQgPATgOAAIgEgBgAgGg8QgIAHgCANQgDAMAEALQAFAKAIABQAHACAIgHQAIgIACgNQADgNgEgKQgEgKgIgCIgDAAQgHAAgGAHg");
	this.shape_7.setTransform(213.7435,267.9505);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgFAfQgIgCgFgJQgEgLADgMQACgNAIgHQAIgIAIABQAIACAEALQAEAKgDAMQgCAMgIAIQgGAGgFAAIgEAAg");
	this.shape_8.setTransform(204.325,266.0848);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_8},{t:this.shape_7}]}).wait(1));

	// Layer 7
	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AgEAfQgIgCgEgKQgEgJACgMQACgNAHgIQAHgIAHABQAIABAEALQACAFABAHQgGANgEAQIAAABQgGAHgGAAIgCAAg");
	this.shape_9.setTransform(163.9042,265.3693);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#000000").s().p("AgNBUQgQgDgIgaQgHgbAFghIACgIQADgQAGgOQAFgLAGgIQAQgXAPADQAQACAIAaQAHAagFAiQgGAjgQAWQgOAVgOAAIgDAAgAgHg7QgHAIgCANQgCAMAEAKQAEAKAIABQAHABAHgIQAHgIACgNQACgNgEgJQgEgKgIgCIgDAAQgFAAgGAIg");
	this.shape_10.setTransform(168.775,269.0498);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_10},{t:this.shape_9}]}).wait(1));

	// Layer 6
	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AA9BcIgMABQgBAAAAAAQgBAAAAAAQAAAAAAAAQABAAAAAAIg3gCQg4gEgJgRQgKgSgCgbQgCgdAKgaQAHgSALgQIAKgKQAoghAoAbQAGACAIALIALANIAGAOQARAiACAqIACAMIABACIgDApIgTACgAAfhLIAAAAIAAAAg");
	this.shape_11.setTransform(168.501,269.2425);

	this.timeline.addTween(cjs.Tween.get(this.shape_11).wait(1));

	// Layer 5
	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("AhqBlQgYh1A8g6QA9g6BHA1QBNAtglB0QhbAVg1ACg");
	this.shape_12.setTransform(212.5974,267.5165);

	this.timeline.addTween(cjs.Tween.get(this.shape_12).wait(1));

	// Layer 4
	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#000000").s().p("AgZAkIgOAFQgVAKgPAOIABgCQAQgdAhgSIAfAJQAHgQgOhWQAbA3gGA6QAeAOAaAbQgygbgzgOg");
	this.shape_13.setTransform(184.125,277.75);

	this.timeline.addTween(cjs.Tween.get(this.shape_13).wait(1));

	// Layer 3
	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#000000").s().p("AgRgFQASgHAQARIgEACIgGABQgJAAgPgNg");
	this.shape_14.setTransform(186.1,286.2203);

	this.timeline.addTween(cjs.Tween.get(this.shape_14).wait(1));

	// Layer 2
	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#DC8145").s().p("AAoAsIgXgPQgUgQgPgBIAEgEIgRgDIgBADIgGgDIABAAIgEgBIAAgDIAHgBQAOgIAGgkIADAcIgEASQAVAEAYAaIALAMIABABg");
	this.shape_15.setTransform(186.3,279.725);

	this.timeline.addTween(cjs.Tween.get(this.shape_15).wait(1));

	// Layer 1
	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#000099").s().p("AAAAAIAAAAIAAAAg");
	this.shape_16.setTransform(235.925,274.125);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#47350E").s().p("AAAAAIAAgBIABADg");
	this.shape_17.setTransform(234.625,244.375);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#E1997B").s().p("AAAABIAAgBIAAABg");
	this.shape_18.setTransform(209.15,231.05);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#DB8460").s().p("Ak3BBIACABIAAAAIALAOgAEQARIAAAAIgBABgAE1hPIADAFIgBAAg");
	this.shape_19.setTransform(221.55,277.625);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#DC8145").s().p("AoFAtIgCgWIACgVQADgTAIAAIABAAIACACQAKAMAOAcQgZAIAAAeIAAAEQgJgCgEgUgAHZAaQAhgqglgmQAQgQAaAFIACAAIAHAUIAAAMQgBAMgJANQgWAcgPAGg");
	this.shape_20.setTransform(201.475,276.7155);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#E6A377").s().p("AgWFAQgUgLgTgUQgSgUgGgxQgGgyAPgVQAPgWAZAVIAOANIgCArIgEgFQgOgTgRgCIAEAEIgCAAQgHAAgEAUIgCAVIADAWQAEAUAJACIACAQIABgHQAGggASgCQgBADABAOQACAfADAQIADAPgABXlAIAAABIgCACg");
	this.shape_21.setTransform(156.5143,256.725);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#E19562").s().p("AiGG3QhFgHgfggIgWgYIANAYIACAEIgcgGQgUgDgygVQgzgWgqgjQgzgzgIgZQgIgZgBgJIgGgxQgFgoAHhFIABgFIgCg2QgBgXAAgrIgBhhIAAgDIABgEIADhLQACg1AKgjQAIggAcgpIAEgFIAAAGIACAOIAHAXIAegoIACgCIAVAuIAdgrIAQAsIAdgrIAZAqIAdg0IASApIAAAAIACAGIAkg7IAeA7IAlg5IAjA4IAYg2IAfA3IAdgyIAgAxIABADIAUg2IAZAyIAWgwIAPAsIAdgsIAdAqIAegwIAYAtIANgSIACAJIABAAQAFAbAMAiIAAABIACAEQALAfALAXIAAAAIAMAZIAAAAIABACIABABIAAABIAEAZIgBAAIACADIAFApQAGBCAFBnIgEBVIAAAAIAAAAQAxhdA7gPIBEgDQASAHAGASQARAtgGAwQgHAggXAeQglAygzgBQgtgBgLgHIAUATQggA4g6ArQg7AshDAdQguAVgxAIIgWACIAIgUIgGAGQg2AuhIACIgcAAgAkdEOIABgBIgBAAgAiRC8IgMgOIAAAAIgBgBIgBAAgAGaA6QAUATgCAaQgCATgGAGIADgCIABgBQAPgGAWgdQAJgNACgMIAAgMIgIgUIgDgFQgIgRggARQgjASgUA4QAhgsALAAIAAAAgAAclkIABAAIAAgCgAkhl2IAAABIABgCg");
	this.shape_22.setTransform(206.3146,266.825);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#36150E").s().p("AFfF0IAAgKIgQjRIAAAAIAZACIgFgFIgZgeIgBgCIgCgDIgNgbIAAAAIghhZQgJgeAAgdIAAgJIAEgYIAAAAIgBAAQgcAcgHAWIgbgyIgbA0IgbgxIgbAuIgWgvIgVAwIgagyIAAAAIgDAGQgLAagGATIgBAAIghguIgZAvIgig1QgRAigHATIggg4IAAAAIgBAAIggA5Igdg5IgBAAIgCAAIgjAzIgCgEIAAAAIAAAAIgVgpIgcA0IgTgqIghAwIgMg7IggA5IgRgzIgGAGQgMAMgKAPIAAAAIgGAKIABgTIAHgjIAAAAIgmApIgCACQgfAlgMArQgGAUgDAZIgFA3IAACwIgahyQgThdAKhkQALhmBlhvIARgPQAjgeAngYQBgg0BogVQBSgPBMACQBIAEBGATQA8ARA8AcQAyAXAuAhQAGgXgGgKQAUAagNAQQAjgiASAZQgSgKgbAWQBTBFAaBiQAoCYgyDlQgZgDg5ANQgkAOggAiIgEAFIAAgCg");
	this.shape_23.setTransform(203.2301,229.2076);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#000000").s().p("AhnJkQgvgGgtgbIgpgJIgBAAQghgHglgQIgzgaQgygegfgmIggg0IgdgRQgugcgNg8QgMg8ATgoQASgoAxAcQABgGgDgSIgnirQgfh9AOhoQAMhlBnhrIAZgZIgFAHIAPgRQAlgbAlgVQBhgxBogTQBVgRBWAFQBAAEBBANIAwAPQBmAnA1AmQACgIgJgjQAqAlACAUQANgGALACQAkAFgHAlQgYgOgRAHQAiAdAWAfQBHBlgFCpQgFCggXA7IgCAGIADADQAUAUAJAdQALApgGAsQgJArgeAnQglAwhJABQgyBIhOA0QhTA4hGASQhGASgLgEIgRAKQgtAZhIAAIgVgBgAjFIqQAfAgBGAHIACABIAbgBQBIgBA2gvIAHgFIgIAUIAWgDQAxgIAugUQBCgdA8gsQA5grAgg5IgTgTQAKAIAuABQAyAAAmgxQAXgeAHggQAFgxgQguQgGgSgTgHIhEAEQg6AOgxBeIgBAAIAEhWQgEhmgHhBIgFgpIAAgEIgEgYIgBgCIgBgBIgBgCIABABIgNgaIAAABQgKgXgLgfIgCgFIAAgBQgMghgGgbIAAgBIgCgJIgNASIgYgtIgeAxIgdgrIgdAtIgQgsIgWAvIgZgyIgUA2IgBgCIgggyIgdAzIgfg3IgXA2Igjg4IglA4Igeg7IgkA7IgDgFIAAgBIgSgpIgdA0IgZgpIgcArIgQgsIgeArIgUguIgBgCIgCAEIgeAnIgHgXIgCgOIAAgGIgDAFQgcAqgIAfQgKAjgDA1IgDBLIgBAEIABADIABBgQgBAsABAWIACA4IAAAEQgHBGAFAnIAGAxQABAJAIAaQAIAZAyAyQAqAkAzAVQAzAVAUAEIAbAFIgBgEIgOgXgAnfF3IgDgQQgEgQgCgfQgBgOACgCQgTABgFAgIgBAHIgDgQIAAgEQAAgeAZgHQgOgegKgMIgCgCIgEgDQARACAPASIAEAFIACgrIgOgNQgZgUgPAVQgPAWAGAxQAFAyATAUQASATAUAMIAEABgAFmCYIAEgEQAfgiAlgOQA5gOAYAEQAyjkgoiZQgahihThFQAcgWARAKQgRgZgjAiQAMgRgUgaQAGAKgGAYQgtgigzgXQg8gcg7gQQhGgThJgEQhLgDhSAQQhpAVhgA0QgmAXgkAeIgQAQQhmBugKBmQgLBmAUBcIAZByIABivIAEg4QAEgZAFgTQAMgtAggkIABgCIAmgqIAAABIgGAiIgBATIAFgJIABAAQAJgPAMgNIAGgGIARAzIAhg4IALA6IAhgwIAUArIAcg1IAUApIABAAIAAABIABADIAkgyIACgBIABABIAcA5IAhg5IAAgBIABABIAfA4QAHgTASgiIAiA1IAZgvIAhAtIAAAAQAGgTAMgZIACgGIABAAIAZAxIAWgvIAVAuIAbgtIAbAwIAbgzIAcAyQAGgWAdgcIABgBIAAABIgEAYIAAAJQAAAdAJAeIAgBZIABAAIANAbIACADIABACIAZAfIAFAFIgZgDIgBAAIAQDRIAAAJIAAAAIABACgAHREBQADgagUgSQgLgBghAsQATg3AjgTQAggRAJASIABAFQgagFgQAQQAlAlghArIgBABIgEADQAGgGACgUgAj7jbIABgCIgBACg");
	this.shape_24.setTransform(202.5943,251.3514);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(146.1,190.1,113.00000000000003,122.6);


(lib.shape89 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#5A8E24").s().p("AhaGYQiOgEiFgmIAAgDIAAgsQAAhqARiHIAAgBIAEgiQASiAAmiKIABAAIgBgBIAAABIAAgBIAAgGIAHhmIAhgXIASgMIADgCIAAABIAaAlQANAQARAKQAQALAlAHQAlAHAfgFIAVgEQAdgKAagRQAagSAWgeQAVgeAEgOIAhAHQAXAGAcANIAeAOIANAHIANAGIAMAHIAMAHIAVANIARAOIARAPIAIAMIAFAQIAEATIADAQIACASIACAVIABAMIABAMIAAANIAGBCIAGBZIAAAAIAAAHQAEARAAAhIABAGQAICQgEBCIgEAwQhEAlhyAeQhiAaiAAAIgrgBgAhzivQg3AAgkAiQgnAkAAAwQAAAwAnAhQAkAiA3AAQAzgCAmgjQAkgiAAgvQAAgxgkgiQgkgggxAAIgEAAgAkalMIAAAAIgDAEIgDACIAGgGg");
	this.shape.setTransform(3.3783,5.8607);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E19562").s().p("Ah0AtIA0gWQAjgOCGhDIAMADIAAAAIgBAFQgLAagVAYQgTAUgWAPQgXANgbAHIhAADQgagDgTgKg");
	this.shape_1.setTransform(-0.475,-29.85);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#DC8145").s().p("AhdAwQgRgMgMgRIgHgOIgHgPIAAAAIAygTIA9gPIBGgKIBHAEIAVADQiHBCghAPIg0AVg");
	this.shape_2.setTransform(-3.75,-30.875);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFCC33").s().p("AhZBUQgmgiAAgwQAAgwAmgjQAlgjA1AAQA0gBAmAiQAkAhABAxQgBAvgkAjQgmAjg0ABQg1AAglghg");
	this.shape_3.setTransform(-8.4,-0.0532);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AjhGjQhSgNg6gPIgNgCIgDhGQgDg2ALhgIAWitQALhNAwiCIADgFIAAABIAAAAIABAAIgBABQgmCJgSCAIgEAjIAAAAQgRCIAABqIAAArIAAADQCFAnCOAEQCbAFBygeQBygfBEglIAEgwQAEhCgIiQIgBgGQAAgggEgSIAAgIIAAAAIgGhYIgGhCIAAgMIgBgNIgBgLIgCgWIgCgSIgDgQIgEgTIgFgPIgIgMIgRgPIgRgOIgVgNIgMgHIgMgHIgNgHIgNgGIgegOQgcgNgXgGIghgIQgEAOgVAfQgWAegaARQgZARgeAKIgVAEQgfAGglgHQglgHgQgLQgRgLgNgQIgaglIAAAAIgDACIgSALIghAXIABgHIADgVIAQgLIAXgOIAIgDIA4gWIAegIIA4gNIA+gGQAbgCAfADIA9AHIABABIAFAAIAGACIA3AQQAbAJAaANIAVALIAMAHIAMAHIALAHIARALIALAIIALAHIAKAIIARAQIALAQIAFANIACAQIADARIACAPIACAQIACAQIABAPIABAWIAAACIAFBBQABAgADAeIADA7IACAYQAHBdgCA9IgDBIIAAAtQiXBRizAPQg3AEg0AAQhaAAhNgMgAhhmTIg9APIgzATIABAAIAHAQIAHAOQALARASAMIAKAHQASAKAaAEIBBgEQAcgHAWgNQAVgPAUgVQAUgXALgaIABgGIAAAAIgMgCIgWgDIhGgEg");
	this.shape_4.setTransform(3.4561,5.0485);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-34.8,-38,76.6,86.2);


(lib.shape88 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#404248").s().p("AiUBIQh0gEgpgaIgQgQIgBgzIgBgQQAngNBdgIICLgLIB+ADQBfADBSAQIBJANIgBA+IgNADIgMACIjyAnQglAGhJAAIhegCg");
	this.shape.setTransform(1.525,-1.794);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#626473").s().p("AARBVIAAgCIgFgBIi1gCQhggnglgeIgDgDIgPgLIgChPIARAQQApAaB0AEQCSAEA5gIIDzgnIALgCIAOgDIgFBVIjfBCIgjAJIgqAJg");
	this.shape_1.setTransform(1.575,9.125);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AhaCRIgQgCIgMgBIgKgCIgegGIgGgCIgFgCIC0ADIAGAAIAAACIgMAJIgtADgAFCgiIABg/IhJgNQhSgQhfgDIh+gDIiLALQhdAJgnANIABAQIABAzIABBOIgCgCIgDgBIgMgJIAAiNIAAgBQAFgSB8gLICSgJICBAEICUAMIAxAGIBMAMIgFCaIgRAJg");
	this.shape_2.setTransform(1.625,4.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-32.3,-10.6,67.9,29.5);


(lib.shape87 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#626473").s().p("AiODxIgPgLIgMkWIgBADQgBgmADgRIAHgmIAIggQAbhXBZgQQBWgPBDA4QA+A0gIBQQgCBAABAgIACDMIgIAFQgxAng6AXQggAKggAAQhAAAhGgkg");
	this.shape.setTransform(-0.7345,3.8167);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AidEHIgSgQIgJiPIgBgjIgChpIABgoIACgQIAFgdQAEgVAPgfIAIgQQAqhABMgJQBcgHBHA6QBGA5gMBXIgDBfIACC6IgOAUIAAAAIAAAAIgBABIABgCIgCjNQgBgfAChAQAIhQg+g0QhDg4hWAPQhZAQgbBXIgIAgIgHAmQgDARABAmIABgDIAMEWIgBAAgACsDqIAAAAIAAAAIAAAAg");
	this.shape_1.setTransform(-0.8053,0.5074);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-19.6,-25.8,37.7,57.3);


(lib.shape86 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#626473").s().p("AAkDBQgrggg0gXQg0gXg6gOIgFgEQgGgFACgLQACgMAGgOQAGgOALgNIAPgSIAHgGIghAVIgBhgIAAgCIAAAAQAIhQAjguIATgUIAQgLQASgMAXgGIAygGQBOAAAsBAQAZAkAFAWIAEAUIABADQAACIACAnIgCgCIgtgvQAQAfAYAnQAXAmAAAvQAAAvg3Akg");
	this.shape.setTransform(-1.425,6.675);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("ABwESIhCg4IgcgRIAAAAIgUgOQhgg7hDgFQgWgCgIgUQgFgZAIgSQAJgTAAADIgBgzQgCg3ACgRIAGgkQAIgjANgbIAUggIAQgSQALgKANgIIAAAAQApgbA9AAQBYAAAzBJQAZAkAHAfIABAGIABACIABAWIAAAhIAFCrIAFAQQATA3gUAqQgUApgxAVgAiJAKIgPASQgLANgGAOQgGAOgCAMQgCALAGAFIAFAEQA6AOA0AXQA0AXArAgIBYA+QA3gkAAgvQAAgvgXgmQgYgngQgfIAtAvIACACQgCgnAAiIIgBgDIgEgUQgFgWgZgkQgshAhOAAIgyAGQgXAGgSAMIgQALIgTAUQgjAugIBQIAAAAIAAACIABBgIAhgVg");
	this.shape_1.setTransform(-1.5231,6.675);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-21.3,-20.8,39.6,55);


(lib.shape85 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFCC33").s().p("AgUAXQgJgJAAgOQAAgMAJgKQAIgKAMABQAMgBAJAKQAJAKAAAMQAAAOgJAJQgJAKgMAAQgMAAgIgKg");
	this.shape.setTransform(13.55,0.15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// Layer 1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#5A8E24").s().p("AiuA2IgaAAQACgiALgWQALgWAMgJIANgKQAVgLAYgBQAWACAUAJIACABQATALAMATICJgPIgGgKIAcAAIA8gHIAIAjQAHAcgFAjQhtADhkAAQhUAAhPgCgABrABIAAAAIAAgBg");
	this.shape_1.setTransform(0.3042,0.1386);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#666666").s().p("AjIBDIGRAAIAAANImRAEgAAnhCQgCgNAMgEQAXAIAiACQAhACAdgJQAcgIgFAcQgaAMgcAAIgRABQgoAAgpgTg");
	this.shape_2.setTransform(0.05,0.025);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AjUBfIAAgQIABgXQADgfALgaQALgdAZgQIAKgHIAXgHIAogDIAVAFIAHACIABAAIBSgMQAGgeAbAHIAtAGQAmABAggIQAfgIABAjQAAAKgDAHQAEAGAGAgQAGAhgGBIgAjJBVIGSgFIAAgNImRAAgAiVgpIgMAJQgMAJgLAWQgMAWgBAjIAaAAQCsAFDIgGQAFgkgHgcIgJgjIg7AHIgcAAIAFAKIiIAQQgNgUgSgKIgDgBQgTgKgXgCQgYABgVAMgAgvgxQAVARADALIAXgEQgOgWgPgFgAgPg2QAFACAXAaIAagDIgkgbgAALgbIAAAAgAARg5IAjAaIAigDIg6gagAAnhBQAxAWAxgFQAbABAbgMQAFgdgcAJQgdAIgigCQghgCgXgIQgNAEADAOgABtACIAAAAIABABg");
	this.shape_3.setTransform(0.0565,-0.0003);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#D9D9D9").s().p("AhCgIIASgCQAPAFAPAVIgYADQgDgKgVgRgAgigMIATgDIAjAaIgZAEQgYgZgFgCgAgBgQIAKgCIA6AYIgiADg");
	this.shape_4.setTransform(1.975,-4.175);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-21.2,-9.4,42.599999999999994,18.9);


(lib.shape84 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#626473").s().p("AiWDVIgChgIgFiuIgChCQAEgfAQgeQAPgfAdgVQAdgWAggGQAigEAfALQAdALAZAUQAXAUASAfIAFALQANAlAFBbIAFBpIAGCNQgbARgZALIgQAHQg4AVgwAAQhNAAg9g1gAiRDCIABgDIAAgHg");
	this.shape.setTransform(0.675,4.0269);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AilDqQgCiQgFh5IgEg2IABgCIAEgOQAIgdALgbQANgeAWgUQAYgXAegKQAdgLAdAEQAgACAgAOQAdAOAYAZQAVAYAOAdIAFALIAHAXIABAIQAFAZABAaIALEYIgPAMIgHiNIgEhpQgFhbgNglIgGgLQgRgfgXgUQgZgUgdgLQgggLghAEQggAGgdAWQgdAVgPAfQgQAegFAfIADBCIAFCuIACBgg");
	this.shape_1.setTransform(0.5,0.4063);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-17.1,-24.5,35.3,55.2);


(lib.shape81 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000033").s().p("AAzAvIAAAAIABAAgAgzgvIABAAIAAABg");
	this.shape.setTransform(-0.975,-7.9);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AgSCUIgMgTIgDgGIgaAOIgRhHQgLg1gCgvQgCg6AIg6IAMgOIADgDIABAAIAAAAIgBASIgCATIgCAjIAAAvIADArIAHA7QAFAgAIAaIAFgDIAggWQgPgngDgnQgEgngBgCIgKgsIAoA8IAUAfIAtgfIgmgzIABgLQADgTgIgfQARAeAAAaIgBgBIAAABIABAAIAAABIABABIAEAGIAFAHIADgUQABgWgGgXQgFgYgFgGIAAAAIABABIABABQATALAHAgQAHAggGAYIgEALIAQAUIAFAHIgTARIAeAwIgZAeIABADIABACIAAgBIAEAHIACAEIgsAxIgEgHIgfAdgAABBeIgOAOIgBABIgEADIAHAOIALASIAEgFIAXgYIgDgFQgNgcgLhDIgSgcQAHBAAMArgAAmBuIACgCIAIgHIAEgFIgBgBIgGgMIAAAAIgZg0IAAgBIgEADIABAEIACALIACAJIAAAAQAGAYALAdgAAvANIgMAIIABACIAMAaIAIARIABAAIAPgPIABAAIgYgog");
	this.shape_1.setTransform(0.6716,4.15);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#E19562").s().p("AgLCWIgHgOIAEgDIABgBIAOgNQgMgsgHhBIASAeQALBDANAbIADAGIgXAXIgEAFgAg+BOIgHg8IgDgqIAAguIACgjIACgUIABgRIADgBIABgCIABgBIALgLQApgfAsA+IgBgCQAFAGAFAYQAGAYgBAVIgDAVIgFgHIgEgHIgBgBIAAgBQAAgagRgdQAIAegDATIgBAMIAmAxIgtAhIgUghIgog6IAKArQABACAEAnQADAoAPAnIggAVIgFAEQgIgagFghgAAVBRIAAABIgCgKIgCgLIgBgEIAEgCIAAABIAZAzIAAAAIAGAMIABABIgEAFIgIAHIgCACQgLgdgGgYgAA4BaIgIgQIgMgaIgBgDIAMgIIACgCIAYAoIgBABIgPAOg");
	this.shape_2.setTransform(0.675,1.7305);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-8.3,-15.1,18,36.1);


(lib.shape80 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#E19562").s().p("Ag9DMIgEgCQgPgOgFgTIgEgZQgCgyACgyIABgSIACg2IALhoQAGgyAHgaIBXgEQAjADAXAOIABAAIAHABIgLAjIgHAWIgjB5QgKAkgFAlIgBAHIgGA0IgDApIgGAcQgHASgRAHQgJADgIAAQgOAAgNgJgABRjCIABgBIgBAAg");
	this.shape.setTransform(0.175,3.1606);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("Ag6DWIgDgBQgOgJgJgOQgJgOgEgQQgEgTAAgYIABhOIAAgaIABgRQACg2AJhOQAJhOARgDIADgBIgDABIADAAQgHAagGAxIgKBpIgCA2IgBASQgCAyACAxIADAaQAGATAPANIADADQAVAOAYgJQAPgGAJgSIAFgdIAEgoIAFg0IACgIQAEgkAKgkIAjh5IAIgWIAKgjQAPALgPArIgBADIgQAwQgXBIgNBJIgBAHIgFAtIgEAyIgBAMQgDAYgQARQgRAQgWABg");
	this.shape_1.setTransform(-0.1775,4.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-10.3,-18.1,20.3,44.1);


(lib.shape79 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#5A8E24").s().p("Ah/CHQAThCAchBQAXg2AfgzQAQgaASgYQAggrAyASQAbAKAHAdQAHAZgFAaIgOBXIgoC1g");
	this.shape.setTransform(-0.4913,-2.276);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E19562").s().p("AgoAwQgegOgGgVQgFgUALgvIB4AYIAEABIASAFIAGACIABAAIAAAAIgBAAQgLA5gmANQgTAHgQAAQgSAAgQgHgABOgaIABAAIgBACg");
	this.shape_1.setTransform(-4.2667,21.3814);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#DC8145").s().p("ABJAZIAAgDIAAABIAAACIAAABIgGgCIgSgFIgFgBIh4gWIAAABIAFgWICUAeIgEAVg");
	this.shape_2.setTransform(-3.7375,16.425);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AgiD+QgtgCgagUQgbgVAGglIAIgxIAFgXIgKgDIgXgGQAph7Aag0IArhTQARgfAhgjQAigfAsANQAZAJASAWQALANABARQABAZgCAYIgMBOIgDAQIgiCsIgFAUIgZgFIgHAYQgNAwgTAVQgSATgoAAIgEAAgAhsDEQAGAVAeAOQAfAOAngOQAlgNALg6IABAAIiVgfIAAAAICUAfIAAAAIABAAIADgWIiTgfIgGAWIABAAQgLAuAFAVgAAOjMQgSAYgQAaQgfAygXA4QgcBAgTBCIDHAvIAoi0IAOhYQAFgagHgZQgHgegbgJQgPgGgNAAQgfAAgXAfgAAuCgIAAgCIABACgAhnCBIABgBIAAABg");
	this.shape_3.setTransform(-1.0719,3.0831);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-15.8,-22.3,29.5,50.8);


(lib.COVER_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_1 = function() {
		playSound("sound31ideltoover");
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(1).call(this.frame_1).wait(3));

	// Layer 1
	this.instance = new lib.COVER();
	this.instance.setTransform(-240,-163.5,0.6,0.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.66,scaleY:0.66,x:-264,y:-180},0).wait(1).to({scaleX:0.6,scaleY:0.6,x:-240,y:-163.5},0).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-264,-180,528,359.7);


(lib.Path_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.bf(img._6dpi20, null, new cjs.Matrix2D(1,0,0,1,-20,797.5)).s().p("EhOHA+5MAAAh9xMCcPAAAMAAAB9xg");
	this.shape_1.setTransform(500,402.5);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Path_1, new cjs.Rectangle(0,0,1000,805), null);


(lib.bg1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 2
	this.instance = new lib._16024105();
	this.instance.setTransform(-130.2,-81.45,0.1638,0.1757);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-130.2,-81.4,262.1,178.2);


(lib.sprite147 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.instance = new lib.shape146_1("synched",0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.sprite147, new cjs.Rectangle(0,0,129.1,91.1), null);


(lib.sprite140 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.instance = new lib.shape139("synched",0);
	this.instance.filters = [new cjs.ColorFilter(0.55859375, 0, 0, 1, 93, 137, 0, 0)];
	this.instance.cache(-2,-2,233,233);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.sprite140, new cjs.Rectangle(0,0,229,229), null);


(lib.text138 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.instance = new lib.Verdana_Bold_("synched",0);
	this.instance.setTransform(167.05,51,0.2353,0.2353);
	this.instance.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance.cache(3,-12,13,14);

	this.instance_1 = new lib.Verdana_Bold_s("synched",0);
	this.instance_1.setTransform(159.95,51,0.2353,0.2353);
	this.instance_1.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_1.cache(0,-31,30,34);

	this.instance_2 = new lib.Verdana_Bold_t("synched",0);
	this.instance_2.setTransform(154.5,51,0.2353,0.2353);
	this.instance_2.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_2.cache(-1,-38,25,41);

	this.instance_3 = new lib.Verdana_Bold_s("synched",0);
	this.instance_3.setTransform(147.4,51,0.2353,0.2353);
	this.instance_3.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_3.cache(0,-31,30,34);

	this.instance_4 = new lib.Verdana_Bold_a("synched",0);
	this.instance_4.setTransform(139.4,51,0.2353,0.2353);
	this.instance_4.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_4.cache(0,-31,32,34);

	this.instance_5 = new lib.Verdana_Bold_L("synched",0);
	this.instance_5.setTransform(135.3,51,0.2353,0.2353);
	this.instance_5.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_5.cache(3,-39,31,41);

	this.instance_6 = new lib.Verdana_Bold_p("synched",0);
	this.instance_6.setTransform(126.9,51,0.2353,0.2353);
	this.instance_6.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_6.cache(2,-31,33,43);

	this.instance_7 = new lib.Verdana_Bold_o("synched",0);
	this.instance_7.setTransform(118.65,51,0.2353,0.2353);
	this.instance_7.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_7.cache(0,-31,35,34);

	this.instance_8 = new lib.Verdana_Bold_r("synched",0);
	this.instance_8.setTransform(112.7,51,0.2353,0.2353);
	this.instance_8.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_8.cache(2,-30,24,32);

	this.instance_9 = new lib.Verdana_Bold_o("synched",0);
	this.instance_9.setTransform(104.45,51,0.2353,0.2353);
	this.instance_9.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_9.cache(0,-31,35,34);

	this.instance_10 = new lib.Verdana_Bold_L("synched",0);
	this.instance_10.setTransform(100.35,51,0.2353,0.2353);
	this.instance_10.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_10.cache(3,-39,31,41);

	this.instance_11 = new lib.Verdana_Bold_h("synched",0);
	this.instance_11.setTransform(91.8,51,0.2353,0.2353);
	this.instance_11.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_11.cache(2,-41,32,43);

	this.instance_12 = new lib.Verdana_Bold_c("synched",0);
	this.instance_12.setTransform(84.75,51,0.2353,0.2353);
	this.instance_12.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_12.cache(0,-31,30,34);

	this.instance_13 = new lib.Verdana_Bold_d("synched",0);
	this.instance_13.setTransform(163,38,0.2353,0.2353);
	this.instance_13.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_13.cache(0,-41,33,44);

	this.instance_14 = new lib.Verdana_Bold_e("synched",0);
	this.instance_14.setTransform(155.05,38,0.2353,0.2353);
	this.instance_14.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_14.cache(0,-31,34,34);

	this.instance_15 = new lib.Verdana_Bold_p("synched",0);
	this.instance_15.setTransform(146.65,38,0.2353,0.2353);
	this.instance_15.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_15.cache(2,-31,33,43);

	this.instance_16 = new lib.Verdana_Bold_a("synched",0);
	this.instance_16.setTransform(138.65,38,0.2353,0.2353);
	this.instance_16.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_16.cache(0,-31,32,34);

	this.instance_17 = new lib.Verdana_Bold_h("synched",0);
	this.instance_17.setTransform(130.1,38,0.2353,0.2353);
	this.instance_17.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_17.cache(2,-41,32,43);

	this.instance_18 = new lib.Verdana_Bold_s("synched",0);
	this.instance_18.setTransform(123,38,0.2353,0.2353);
	this.instance_18.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_18.cache(0,-31,30,34);

	this.instance_19 = new lib.Verdana_Bold__1("synched",0);
	this.instance_19.setTransform(117.25,38,0.2353,0.2353);
	this.instance_19.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_19.cache(1,-22,23,11);

	this.instance_20 = new lib.Verdana_Bold_L("synched",0);
	this.instance_20.setTransform(113.15,38,0.2353,0.2353);
	this.instance_20.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_20.cache(3,-39,31,41);

	this.instance_21 = new lib.Verdana_Bold_L("synched",0);
	this.instance_21.setTransform(109.05,38,0.2353,0.2353);
	this.instance_21.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_21.cache(3,-39,31,41);

	this.instance_22 = new lib.Verdana_Bold_a("synched",0);
	this.instance_22.setTransform(101.05,38,0.2353,0.2353);
	this.instance_22.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_22.cache(0,-31,32,34);

	this.instance_23 = new lib.Verdana_Bold_b("synched",0);
	this.instance_23.setTransform(92.65,38,0.2353,0.2353);
	this.instance_23.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_23.cache(2,-41,33,44);

	this.instance_24 = new lib.Verdana_Bold_t("synched",0);
	this.instance_24.setTransform(87.2,38,0.2353,0.2353);
	this.instance_24.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_24.cache(-1,-38,25,41);

	this.instance_25 = new lib.Verdana_Bold_o("synched",0);
	this.instance_25.setTransform(78.95,38,0.2353,0.2353);
	this.instance_25.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_25.cache(0,-31,35,34);

	this.instance_26 = new lib.Verdana_Bold_o("synched",0);
	this.instance_26.setTransform(70.7,38,0.2353,0.2353);
	this.instance_26.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_26.cache(0,-31,35,34);

	this.instance_27 = new lib.Verdana_Bold_f("synched",0);
	this.instance_27.setTransform(65.65,38,0.2353,0.2353);
	this.instance_27.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_27.cache(-1,-41,25,43);

	this.instance_28 = new lib.Verdana_Bold__2("synched",0);
	this.instance_28.setTransform(167.05,25,0.2353,0.2353);
	this.instance_28.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_28.cache(-1,-12,19,23);

	this.instance_29 = new lib.Verdana_Bold_n("synched",0);
	this.instance_29.setTransform(158.5,25,0.2353,0.2353);
	this.instance_29.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_29.cache(2,-31,32,33);

	this.instance_30 = new lib.Verdana_Bold_e("synched",0);
	this.instance_30.setTransform(150.55,25,0.2353,0.2353);
	this.instance_30.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_30.cache(0,-31,34,34);

	this.instance_31 = new lib.Verdana_Bold_e("synched",0);
	this.instance_31.setTransform(142.6,25,0.2353,0.2353);
	this.instance_31.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_31.cache(0,-31,34,34);

	this.instance_32 = new lib.Verdana_Bold_r("synched",0);
	this.instance_32.setTransform(136.65,25,0.2353,0.2353);
	this.instance_32.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_32.cache(2,-30,24,32);

	this.instance_33 = new lib.Verdana_Bold_g("synched",0);
	this.instance_33.setTransform(128.25,25,0.2353,0.2353);
	this.instance_33.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_33.cache(0,-31,33,43);

	this.instance_34 = new lib.Verdana_Bold_y("synched",0);
	this.instance_34.setTransform(116.35,25,0.2353,0.2353);
	this.instance_34.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_34.cache(-1,-30,36,42);

	this.instance_35 = new lib.Verdana_Bold_n("synched",0);
	this.instance_35.setTransform(107.8,25,0.2353,0.2353);
	this.instance_35.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_35.cache(2,-31,32,33);

	this.instance_36 = new lib.Verdana_Bold_a("synched",0);
	this.instance_36.setTransform(99.8,25,0.2353,0.2353);
	this.instance_36.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_36.cache(0,-31,32,34);

	this.instance_37 = new lib.Verdana_Bold_m("synched",0);
	this.instance_37.setTransform(87.1,25,0.2353,0.2353);
	this.instance_37.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_37.cache(2,-31,50,33);

	this.instance_38 = new lib.Verdana_Bold_s("synched",0);
	this.instance_38.setTransform(75.9,25,0.2353,0.2353);
	this.instance_38.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_38.cache(0,-31,30,34);

	this.instance_39 = new lib.Verdana_Bold_d("synched",0);
	this.instance_39.setTransform(67.5,25,0.2353,0.2353);
	this.instance_39.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_39.cache(0,-41,33,44);

	this.instance_40 = new lib.Verdana_Bold_L("synched",0);
	this.instance_40.setTransform(63.4,25,0.2353,0.2353);
	this.instance_40.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_40.cache(3,-39,31,41);

	this.instance_41 = new lib.Verdana_Bold_o("synched",0);
	this.instance_41.setTransform(55.15,25,0.2353,0.2353);
	this.instance_41.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_41.cache(0,-31,35,34);

	this.instance_42 = new lib.Verdana_Bold_h("synched",0);
	this.instance_42.setTransform(46.6,25,0.2353,0.2353);
	this.instance_42.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_42.cache(2,-41,32,43);

	this.instance_43 = new lib.Verdana_Bold_L("synched",0);
	this.instance_43.setTransform(167.3,12,0.2353,0.2353);
	this.instance_43.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_43.cache(3,-39,31,41);

	this.instance_44 = new lib.Verdana_Bold_L("synched",0);
	this.instance_44.setTransform(163.2,12,0.2353,0.2353);
	this.instance_44.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_44.cache(3,-39,31,41);

	this.instance_45 = new lib.Verdana_Bold_e("synched",0);
	this.instance_45.setTransform(155.25,12,0.2353,0.2353);
	this.instance_45.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_45.cache(0,-31,34,34);

	this.instance_46 = new lib.Verdana_Bold_c("synched",0);
	this.instance_46.setTransform(148.2,12,0.2353,0.2353);
	this.instance_46.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_46.cache(0,-31,30,34);

	this.instance_47 = new lib.Verdana_Bold_L("synched",0);
	this.instance_47.setTransform(140,12,0.2353,0.2353);
	this.instance_47.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_47.cache(3,-39,31,41);

	this.instance_48 = new lib.Verdana_Bold_L("synched",0);
	this.instance_48.setTransform(135.9,12,0.2353,0.2353);
	this.instance_48.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_48.cache(3,-39,31,41);

	this.instance_49 = new lib.Verdana_Bold_y("synched",0);
	this.instance_49.setTransform(128.1,12,0.2353,0.2353);
	this.instance_49.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_49.cache(-1,-30,36,42);

	this.instance_50 = new lib.Verdana_Bold_h("synched",0);
	this.instance_50.setTransform(119.55,12,0.2353,0.2353);
	this.instance_50.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_50.cache(2,-41,32,43);

	this.instance_51 = new lib.Verdana_Bold_p("synched",0);
	this.instance_51.setTransform(111.15,12,0.2353,0.2353);
	this.instance_51.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_51.cache(2,-31,33,43);

	this.instance_52 = new lib.Verdana_Bold_o("synched",0);
	this.instance_52.setTransform(102.9,12,0.2353,0.2353);
	this.instance_52.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_52.cache(0,-31,35,34);

	this.instance_53 = new lib.Verdana_Bold_s("synched",0);
	this.instance_53.setTransform(95.8,12,0.2353,0.2353);
	this.instance_53.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_53.cache(0,-31,30,34);

	this.instance_54 = new lib.Verdana_Bold_e("synched",0);
	this.instance_54.setTransform(87.85,12,0.2353,0.2353);
	this.instance_54.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_54.cache(0,-31,34,34);

	this.instance_55 = new lib.Verdana_Bold_m("synched",0);
	this.instance_55.setTransform(75.15,12,0.2353,0.2353);
	this.instance_55.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_55.cache(2,-31,50,33);

	this.instance_56 = new lib.Verdana_Bold_h("synched",0);
	this.instance_56.setTransform(62.5,12,0.2353,0.2353);
	this.instance_56.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_56.cache(2,-41,32,43);

	this.instance_57 = new lib.Verdana_Bold_c("synched",0);
	this.instance_57.setTransform(55.45,12,0.2353,0.2353);
	this.instance_57.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_57.cache(0,-31,30,34);

	this.instance_58 = new lib.Verdana_Bold_a("synched",0);
	this.instance_58.setTransform(47.45,12,0.2353,0.2353);
	this.instance_58.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_58.cache(0,-31,32,34);

	this.instance_59 = new lib.Verdana_Bold_e("synched",0);
	this.instance_59.setTransform(39.25,12,0.2353,0.2353);
	this.instance_59.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 0, 255)];
	this.instance_59.cache(0,-31,34,34);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_59},{t:this.instance_58},{t:this.instance_57},{t:this.instance_56},{t:this.instance_55},{t:this.instance_54},{t:this.instance_53},{t:this.instance_52},{t:this.instance_51},{t:this.instance_50},{t:this.instance_49},{t:this.instance_48},{t:this.instance_47},{t:this.instance_46},{t:this.instance_45},{t:this.instance_44},{t:this.instance_43},{t:this.instance_42},{t:this.instance_41},{t:this.instance_40},{t:this.instance_39},{t:this.instance_38},{t:this.instance_37},{t:this.instance_36},{t:this.instance_35},{t:this.instance_34},{t:this.instance_33},{t:this.instance_32},{t:this.instance_31},{t:this.instance_30},{t:this.instance_29},{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.text138, new cjs.Rectangle(39.8,2.9,135,50.5), null);


(lib.text79 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.instance = new lib.Verdana_Bold_2("synched",0);
	this.instance.setTransform(37.75,25.75,0.3059,0.3059);
	this.instance.filters = [new cjs.ColorFilter(1, 1, 1, 1, 102, 102, 102, 255)];
	this.instance.cache(3,-40,33,42);

	this.instance_1 = new lib.Verdana_Bold_o("synched",0);
	this.instance_1.setTransform(17.35,24,0.4706,0.4706);
	this.instance_1.filters = [new cjs.ColorFilter(1, 1, 1, 1, 102, 102, 102, 255)];
	this.instance_1.cache(0,-31,35,34);

	this.instance_2 = new lib.Verdana_Bold_c("synched",0);
	this.instance_2.setTransform(0,24,0.4706,0.4706);
	this.instance_2.filters = [new cjs.ColorFilter(1, 1, 1, 1, 102, 102, 102, 255)];
	this.instance_2.cache(0,-31,30,34);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.text79, new cjs.Rectangle(1.1,10.4,47,15.4), null);


(lib.text73 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.instance = new lib.Verdana_Bold_2("synched",0);
	this.instance.setTransform(20.4,25.75,0.3059,0.3059);
	this.instance.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 233, 255)];
	this.instance.cache(3,-40,33,42);

	this.instance_1 = new lib.Verdana_Bold_o("synched",0);
	this.instance_1.setTransform(0,24,0.4706,0.4706);
	this.instance_1.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 233, 255)];
	this.instance_1.cache(0,-31,35,34);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.text73, new cjs.Rectangle(1.1,10.4,29.7,15.4), null);


(lib.text70 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.instance = new lib.ZapfDingbats_129("synched",0);
	this.instance.setTransform(0,58.35,1.3725,1.3725);
	this.instance.filters = [new cjs.ColorFilter(1, 1, 1, 1, 102, 102, 102, 255)];
	this.instance.cache(0,-29,43,24);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.text70, new cjs.Rectangle(2.5,20.6,53.7,26.9), null);


(lib.text59 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.instance = new lib.ZapfDingbats_129("synched",0);
	this.instance.setTransform(0,58.35,1.3725,1.3725);
	this.instance.filters = [new cjs.ColorFilter(1, 1, 1, 1, 255, 102, 0, 255)];
	this.instance.cache(0,-29,43,24);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.text59, new cjs.Rectangle(2.5,20.6,53.7,26.9), null);


(lib.text20Over = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.instance = new lib.Verdana_Bold_p("synched",0);
	this.instance.setTransform(102.95,10,0.1961,0.1961);
	this.instance.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 51, 255)];
	this.instance.cache(2,-31,33,43);

	this.instance_1 = new lib.Verdana_Bold_e("synched",0);
	this.instance_1.setTransform(96.3,10,0.1961,0.1961);
	this.instance_1.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 51, 255)];
	this.instance_1.cache(0,-31,34,34);

	this.instance_2 = new lib.Verdana_Bold_t("synched",0);
	this.instance_2.setTransform(91.75,10,0.1961,0.1961);
	this.instance_2.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 51, 255)];
	this.instance_2.cache(-1,-38,25,41);

	this.instance_3 = new lib.Verdana_Bold_s("synched",0);
	this.instance_3.setTransform(85.8,10,0.1961,0.1961);
	this.instance_3.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 51, 255)];
	this.instance_3.cache(0,-31,30,34);

	this.instance_4 = new lib.Verdana_Bold_s("synched",0);
	this.instance_4.setTransform(76.45,10,0.1961,0.1961);
	this.instance_4.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 51, 255)];
	this.instance_4.cache(0,-31,30,34);

	this.instance_5 = new lib.Verdana_Bold_u("synched",0);
	this.instance_5.setTransform(69.35,10,0.1961,0.1961);
	this.instance_5.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 51, 255)];
	this.instance_5.cache(2,-30,32,33);

	this.instance_6 = new lib.Verdana_Bold_o("synched",0);
	this.instance_6.setTransform(62.5,10,0.1961,0.1961);
	this.instance_6.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 51, 255)];
	this.instance_6.cache(0,-31,35,34);

	this.instance_7 = new lib.Verdana_Bold_i("synched",0);
	this.instance_7.setTransform(59.1,10,0.1961,0.1961);
	this.instance_7.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 51, 255)];
	this.instance_7.cache(2,-41,14,43);

	this.instance_8 = new lib.Verdana_Bold_v("synched",0);
	this.instance_8.setTransform(52.6,10,0.1961,0.1961);
	this.instance_8.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 51, 255)];
	this.instance_8.cache(-1,-30,36,32);

	this.instance_9 = new lib.Verdana_Bold_e("synched",0);
	this.instance_9.setTransform(45.95,10,0.1961,0.1961);
	this.instance_9.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 51, 255)];
	this.instance_9.cache(0,-31,34,34);

	this.instance_10 = new lib.Verdana_Bold_r("synched",0);
	this.instance_10.setTransform(41,10,0.1961,0.1961);
	this.instance_10.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 51, 255)];
	this.instance_10.cache(2,-30,24,32);

	this.instance_11 = new lib.Verdana_Bold_p("synched",0);
	this.instance_11.setTransform(34,10,0.1961,0.1961);
	this.instance_11.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 51, 255)];
	this.instance_11.cache(2,-31,33,43);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.text20Over, new cjs.Rectangle(34.9,2.4,74.69999999999999,9.6), null);


(lib.text14Over = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.instance = new lib.Verdana_Bold_p("synched",0);
	this.instance.setTransform(111.9,10,0.1961,0.1961);
	this.instance.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 51, 255)];
	this.instance.cache(2,-31,33,43);

	this.instance_1 = new lib.Verdana_Bold_e("synched",0);
	this.instance_1.setTransform(105.25,10,0.1961,0.1961);
	this.instance_1.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 51, 255)];
	this.instance_1.cache(0,-31,34,34);

	this.instance_2 = new lib.Verdana_Bold_t("synched",0);
	this.instance_2.setTransform(100.7,10,0.1961,0.1961);
	this.instance_2.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 51, 255)];
	this.instance_2.cache(-1,-38,25,41);

	this.instance_3 = new lib.Verdana_Bold_s("synched",0);
	this.instance_3.setTransform(94.75,10,0.1961,0.1961);
	this.instance_3.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 51, 255)];
	this.instance_3.cache(0,-31,30,34);

	this.instance_4 = new lib.Verdana_Bold_t("synched",0);
	this.instance_4.setTransform(86.8,10,0.1961,0.1961);
	this.instance_4.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 51, 255)];
	this.instance_4.cache(-1,-38,25,41);

	this.instance_5 = new lib.Verdana_Bold_x("synched",0);
	this.instance_5.setTransform(80.1,10,0.1961,0.1961);
	this.instance_5.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 51, 255)];
	this.instance_5.cache(-1,-30,37,32);

	this.instance_6 = new lib.Verdana_Bold_e("synched",0);
	this.instance_6.setTransform(73.45,10,0.1961,0.1961);
	this.instance_6.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 51, 255)];
	this.instance_6.cache(0,-31,34,34);

	this.instance_7 = new lib.Verdana_Bold_n("synched",0);
	this.instance_7.setTransform(66.35,10,0.1961,0.1961);
	this.instance_7.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 51, 255)];
	this.instance_7.cache(2,-31,32,33);

	this.instance_8 = new lib.Verdana_Bold_o("synched",0);
	this.instance_8.setTransform(56.1,10,0.1961,0.1961);
	this.instance_8.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 51, 255)];
	this.instance_8.cache(0,-31,35,34);

	this.instance_9 = new lib.Verdana_Bold_t("synched",0);
	this.instance_9.setTransform(51.55,10,0.1961,0.1961);
	this.instance_9.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 51, 255)];
	this.instance_9.cache(-1,-38,25,41);

	this.instance_10 = new lib.Verdana_Bold_p("synched",0);
	this.instance_10.setTransform(41.15,10,0.1961,0.1961);
	this.instance_10.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 51, 255)];
	this.instance_10.cache(2,-31,33,43);

	this.instance_11 = new lib.Verdana_Bold_i("synched",0);
	this.instance_11.setTransform(37.75,10,0.1961,0.1961);
	this.instance_11.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 51, 255)];
	this.instance_11.cache(2,-41,14,43);

	this.instance_12 = new lib.Verdana_Bold_k("synched",0);
	this.instance_12.setTransform(31.05,10,0.1961,0.1961);
	this.instance_12.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 51, 255)];
	this.instance_12.cache(2,-41,34,43);

	this.instance_13 = new lib.Verdana_Bold_s("synched",0);
	this.instance_13.setTransform(25.1,10,0.1961,0.1961);
	this.instance_13.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 51, 255)];
	this.instance_13.cache(0,-31,30,34);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.text14Over, new cjs.Rectangle(25.6,2.4,92.9,9.6), null);


(lib.sprite77 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 2
	this.instance = new lib.text79();
	this.instance.setTransform(100.5,5.6,1,1,-59.9996);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(83));

	// Mask Layer 7 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("A4COGMAeGgsDMAR/AoIMgnYATzIAAAAg");
	mask.setTransform(117.85,-24.3747);

	// Masked Layer 8 - 7
	this.instance_1 = new lib.text70();
	this.instance_1.setTransform(213.6,-50.7,0.9798,0.9798,107.3393);

	var maskedShapeInstanceList = [this.instance_1];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:0.9787,scaleY:0.9787,rotation:110.1321,x:210.95,y:-43.05},1).to({scaleX:0.9784,scaleY:0.9784,rotation:142.7495,x:175.2,y:43.95},81).wait(1));

	// Mask Layer 4 (mask)
	var mask_1 = new cjs.Shape();
	mask_1._off = true;
	mask_1.graphics.p("A4COGMAeGgsDMAR/AoIMgnYATzIAAAAg");
	mask_1.setTransform(117.85,-24.3747);

	// Masked Layer 5 - 4
	this.instance_2 = new lib.text70();
	this.instance_2.setTransform(67,95.6,0.9842,0.9842,-174.7502);

	var maskedShapeInstanceList = [this.instance_2];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_1;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({scaleX:1.0036,scaleY:0.9743,rotation:0,skewX:-136.3186,skewY:-137.0646,x:-1.65,y:79.65},44).to({scaleX:1.0158,scaleY:0.9717,skewX:-117.0765,skewY:-118.0817,x:-36.15,y:64.35},38).wait(1));

	// Mask Layer 1 (mask)
	var mask_2 = new cjs.Shape();
	mask_2._off = true;
	mask_2.graphics.p("A4COGMAeGgsDMAR/AoIMgnYATzIAAAAg");
	mask_2.setTransform(117.85,-24.3747);

	// Masked Layer 2 - 1
	this.instance_3 = new lib.text70();
	this.instance_3.setTransform(168.1,54.2,0.9792,0.9792,150.9258);

	var maskedShapeInstanceList = [this.instance_3];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_2;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({scaleX:0.9783,scaleY:0.9783,rotation:153.7575,x:160.45,y:57.85},1).to({scaleX:0.9834,scaleY:0.9834,rotation:179.5448,x:87,y:89.7},45).to({scaleX:0.9842,scaleY:0.9842,rotation:185.2498,x:69.75,y:95.85},36).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-36.1,-62.2,229.7,137.7);


(lib.sprite71 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 3
	this.instance = new lib.text73();
	this.instance.setTransform(104.35,26.8,1,1,150.0008);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(31));

	// Mask Layer 7 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AuZM3QkmiqiFk6Qg7iNANiYQAZkcEWhNICngZQETgcEJhGQCNgmCLguQA+gWBBAKQDiAYDVBQQAgAMAigEQCVgJAxgaQBCgiA9h5QAcg3CehjIDUiBQAIANAjAXQAiAYAIAMQBGBtgKCnQgFBSguDTQgHAhgXAaQjGDij5CyQkVDFkxCTQktCSk9BvIh6AsQhpAqhmAAQiFAAh/hJg");
	mask.setTransform(61.5131,30.0409);

	// Masked Layer 8 - 7
	this.instance_1 = new lib.text70();
	this.instance_1.setTransform(200.4,-60.8,0.9777,0.9777,88.7739);

	var maskedShapeInstanceList = [this.instance_1];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:0.9784,scaleY:0.9784,rotation:142.7495,x:175.2,y:43.95},30).wait(1));

	// Mask Layer 4 (mask)
	var mask_1 = new cjs.Shape();
	mask_1._off = true;
	mask_1.graphics.p("AuZM3QkmiqiFk6Qg7iNANiYQAZkcEWhNICngZQETgcEJhGQCNgmCLguQA+gWBBAKQDiAYDVBQQAgAMAigEQCVgJAxgaQBCgiA9h5QAcg3CehjIDUiBQAIANAjAXQAiAYAIAMQBGBtgKCnQgFBSguDTQgHAhgXAaQjGDij5CyQkVDFkxCTQktCSk9BvIh6AsQhpAqhmAAQiFAAh/hJg");
	mask_1.setTransform(61.5131,30.0409);

	// Masked Layer 5 - 4
	this.instance_2 = new lib.text70();
	this.instance_2.setTransform(68.8,97.2,0.9842,0.9842,-174.7502);

	var maskedShapeInstanceList = [this.instance_2];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_1;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({scaleX:1.0009,scaleY:0.9752,rotation:0,skewX:-138.8126,skewY:-139.3498,x:12.8,y:86.5},15).to({scaleX:1.0156,scaleY:0.9715,skewX:-113.0187,skewY:-114.024,x:-27.35,y:68.5},15).wait(1));

	// Mask Layer 1 (mask)
	var mask_2 = new cjs.Shape();
	mask_2._off = true;
	mask_2.graphics.p("AuZM3QkmiqiFk6Qg7iNANiYQAZkcEWhNICngZQETgcEJhGQCNgmCLguQA+gWBBAKQDiAYDVBQQAgAMAigEQCVgJAxgaQBCgiA9h5QAcg3CehjIDUiBQAIANAjAXQAiAYAIAMQBGBtgKCnQgFBSguDTQgHAhgXAaQjGDij5CyQkVDFkxCTQktCSk9BvIh6AsQhpAqhmAAQiFAAh/hJg");
	mask_2.setTransform(61.5131,30.0409);

	// Masked Layer 2 - 1
	this.instance_3 = new lib.text70();
	this.instance_3.setTransform(168.9,55.8,0.9792,0.9792,150.9258);

	var maskedShapeInstanceList = [this.instance_3];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_2;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({scaleX:0.9783,scaleY:0.9783,rotation:153.7575,x:161.85,y:59.55},1).to({scaleX:0.9834,scaleY:0.9834,rotation:179.5448,x:94.45,y:91.25},21).to({scaleX:0.9842,scaleY:0.9842,rotation:185.2498,x:78.55,y:97.45},8).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-32.1,-57.9,213.5,135);


(lib.sprite60 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Mask Layer 1 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AqeutIU9AAIgEVXI0xIEg");
	mask.setTransform(-74.3,-12.25);

	// Masked Layer 10 - 1
	this.instance = new lib.text59();
	this.instance.setTransform(-83.9,-81.1,0.9955,0.9955,90.2977);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).to({y:33.6},61).wait(1));

	// Masked Layer 9 - 1
	this.instance_1 = new lib.text59();
	this.instance_1.setTransform(-83.9,-21.65,0.9955,0.9955,90.2977);

	var maskedShapeInstanceList = [this.instance_1];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({y:94.6},61).wait(1));

	// Masked Layer 8 - 1
	this.instance_2 = new lib.text59();
	this.instance_2.setTransform(-83.85,-136.85,0.9955,0.9955,90.2977);

	var maskedShapeInstanceList = [this.instance_2];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({x:-83.95,y:-21.75},61).wait(1));

	// Masked Layer 7 - 1
	this.instance_3 = new lib.text59();
	this.instance_3.setTransform(-12.5,-106.65,0.9955,0.9955,90.2977);

	var maskedShapeInstanceList = [this.instance_3];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({y:8.05},61).wait(1));

	// Masked Layer 6 - 1
	this.instance_4 = new lib.text59();
	this.instance_4.setTransform(-12.5,-47.2,0.9955,0.9955,90.2977);

	var maskedShapeInstanceList = [this.instance_4];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({y:69.05},61).wait(1));

	// Masked Layer 5 - 1
	this.instance_5 = new lib.text59();
	this.instance_5.setTransform(-12.45,-162.4,0.9955,0.9955,90.2977);

	var maskedShapeInstanceList = [this.instance_5];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({x:-12.55,y:-47.3},61).wait(1));

	// Masked Layer 4 - 1
	this.instance_6 = new lib.text59();
	this.instance_6.setTransform(-49.3,-65.85,0.9955,0.9955,90.2977);

	var maskedShapeInstanceList = [this.instance_6];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({y:48.85},61).wait(1));

	// Masked Layer 3 - 1
	this.instance_7 = new lib.text59();
	this.instance_7.setTransform(-49.3,-6.4,0.9955,0.9955,90.2977);

	var maskedShapeInstanceList = [this.instance_7];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({y:109.85},61).wait(1));

	// Masked Layer 2 - 1
	this.instance_8 = new lib.text59();
	this.instance_8.setTransform(-49.25,-121.6,0.9955,0.9955,90.2977);

	var maskedShapeInstanceList = [this.instance_8];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_8).to({x:-49.35,y:-6.5},61).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-131.5,-106.4,98.5,188.4);


(lib.sprite11 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.instance = new lib.shape10("synched",0);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:0},4).to({alpha:1},4).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-14,-14,28,28);


(lib.jSvjHvhJvjkSDFvSDvsdv = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 2
	this.instance = new lib.knsgkasg("synched",0);
	this.instance.setTransform(585.05,-73.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer 1
	this.instance_1 = new lib.plant45("synched",0);
	this.instance_1.setTransform(-131.25,40.6,3,2.8438);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-522.1,-723.9,1251.6,1529.3);


(lib.intro = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("Eg4gAwUMAAAhgnMBxBAAAMAAABgng");
	this.shape.setTransform(85.35,92.275);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("rgba(0,0,0,0)").ss(0.1,1,1).p("Eg4ggwTMBxBAAAMAAABgnMhxBAAAg");
	this.shape_1.setTransform(85.35,92.275);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("rgba(0,0,0,0.749)").s().p("Eg4gAwUMAAAhgnMBxBAAAMAAABgng");
	this.shape_2.setTransform(85.35,92.275);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(1,1,1,0.502)").s().p("Eg4gAwUMAAAhgnMBxBAAAMAAABgng");
	this.shape_3.setTransform(85.35,92.275);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("rgba(1,1,1,0.251)").s().p("Eg4gAwUMAAAhgnMBxBAAAMAAABgng");
	this.shape_4.setTransform(85.35,92.275);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f().s("rgba(0,0,0,0)").ss(0.1,1,1).p("EA4hAwUMhxBAAAMAAAhgnMBxBAAAg");
	this.shape_5.setTransform(85.35,92.275);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("rgba(1,1,1,0)").s().p("Eg4gAwUMAAAhgnMBxBAAAMAAABgng");
	this.shape_6.setTransform(85.35,92.275);

	this.instance = new lib.shape113_1("synched",0);
	this.instance.setTransform(-275,-200);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_2},{t:this.shape_1}]},1).to({state:[{t:this.shape_3},{t:this.shape_1}]},1).to({state:[{t:this.shape_4},{t:this.shape_1}]},1).to({state:[{t:this.shape_6},{t:this.shape_5}]},1).to({state:[{t:this.instance}]},1).to({state:[]},1).wait(327));

	// Layer 2
	this.instance_1 = new lib.shape146("synched",0);
	this.instance_1.setTransform(-146.05,257.85,1.19,1.19);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(333));

	// Layer 3
	this.instance_2 = new lib.shape93("synched",0);
	this.instance_2.setTransform(-151,228,1.19,1.19,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(333));

	// Layer 4
	this.instance_3 = new lib.shape92("synched",0);
	this.instance_3.setTransform(-146.35,188.35,1.19,1.19,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(333));

	// Layer 5
	this.instance_4 = new lib.shape91("synched",0);
	this.instance_4.setTransform(143.9,-218.85,1.1899,1.1899,0,0.4996,-179.5004);

	this.instance_5 = new lib.shape148("synched",0);
	this.instance_5.setTransform(154.9,-211.2,1.1897,1.1897,0,2.2588,-177.7412);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({scaleX:1.1898,scaleY:1.1898,skewX:1.0016,skewY:-178.9984,x:147.1,y:-216.65},1).wait(30).to({skewX:1.5065,skewY:-178.4935,x:150.2,y:-214.5},0).to({_off:true},1).wait(3).to({_off:false,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},0).to({_off:true},3).wait(2).to({_off:false},0).to({_off:true},3).wait(3).to({_off:false},0).to({startPosition:0},1).to({scaleX:1.1895,scaleY:1.1895,skewX:2.2629,skewY:-177.7371,x:154.7,y:-211.25},1).to({_off:true},1).wait(1).to({_off:false,scaleX:1.19,scaleY:1.19,skewX:0,skewY:-180,x:140.85,y:-221},0).wait(32).to({scaleX:1.1898,scaleY:1.1898,skewX:1.5065,skewY:-178.4935,x:150.2,y:-214.5},0).to({_off:true},1).wait(3).to({_off:false,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},0).to({_off:true},3).wait(3).to({_off:false},0).to({startPosition:0},1).to({scaleX:1.1895,scaleY:1.1895,skewX:2.2629,skewY:-177.7371,x:154.7,y:-211.25},1).to({_off:true},1).wait(3).to({_off:false,scaleX:1.189,scaleY:1.189,skewX:-3.5596,skewY:-183.5596,x:117.8,y:-234.85},0).to({_off:true},1).wait(2).to({_off:false,scaleX:1.1891,scaleY:1.1891,skewX:-5.2479,skewY:-185.2479,x:106.65,y:-240.95},0).to({_off:true},3).wait(3).to({_off:false},0).to({_off:true},3).wait(3).to({_off:false},0).to({_off:true},3).wait(3).to({_off:false},0).to({scaleX:1.19,scaleY:1.19,skewX:0,skewY:-180,x:140.85,y:-221},1).to({scaleX:1.1898,scaleY:1.1898,skewX:1.5065,skewY:-178.4935,x:150.2,y:-214.5},2).to({_off:true},5).wait(3).to({_off:false,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},0).to({_off:true},3).wait(3).to({_off:false},0).to({startPosition:0},1).to({scaleX:1.1895,scaleY:1.1895,skewX:2.2629,skewY:-177.7371,x:154.7,y:-211.25},1).to({_off:true},1).wait(1).to({_off:false,scaleX:1.19,scaleY:1.19,skewX:0,skewY:-180,x:140.85,y:-221},0).wait(1).to({startPosition:0},0).wait(20).to({scaleX:1.1898,scaleY:1.1898,skewX:1.5065,skewY:-178.4935,x:150.2,y:-214.5},0).to({_off:true},1).wait(3).to({_off:false,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},0).to({_off:true},3).wait(3).to({_off:false},0).to({startPosition:0},1).to({scaleX:1.1895,scaleY:1.1895,skewX:2.2629,skewY:-177.7371,x:154.7,y:-211.25},1).to({_off:true},1).wait(3).to({_off:false,scaleX:1.189,scaleY:1.189,skewX:-3.5596,skewY:-183.5596,x:117.8,y:-234.85},0).to({_off:true},1).wait(1).to({_off:false,scaleX:1.1895,scaleY:1.1895,skewX:2.2629,skewY:-177.7371,x:154.7,y:-211.25},0).to({_off:true},1).wait(3).to({_off:false},0).wait(33).to({scaleX:1.189,scaleY:1.189,skewX:-3.5596,skewY:-183.5596,x:117.8,y:-234.85},0).to({_off:true},1).wait(2).to({_off:false,scaleX:1.1891,scaleY:1.1891,skewX:-5.2479,skewY:-185.2479,x:106.65,y:-240.95},0).to({_off:true},3).wait(2).to({_off:false,scaleX:1.19,scaleY:1.19,skewX:0,skewY:-180,x:140.85,y:-221},0).wait(1).to({startPosition:0},0).wait(1).to({scaleX:1.1898,scaleY:1.1898,skewX:1.5065,skewY:-178.4935,x:150.2,y:-214.5},0).to({_off:true},1).wait(3).to({_off:false,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},0).to({_off:true},3).wait(3).to({_off:false},0).to({startPosition:0},1).to({scaleX:1.1895,scaleY:1.1895,skewX:2.2629,skewY:-177.7371,x:154.7,y:-211.25},1).to({_off:true},3).wait(3).to({_off:false,scaleX:1.189,scaleY:1.189,skewX:-3.5596,skewY:-183.5596,x:117.8,y:-234.85},0).to({_off:true},1).wait(1).to({_off:false,scaleX:1.1895,scaleY:1.1895,skewX:2.2629,skewY:-177.7371,x:154.7,y:-211.25},0).to({_off:true},1).wait(3).to({_off:false,scaleX:1.1891,scaleY:1.1891,skewX:-5.2479,skewY:-185.2479,x:106.65,y:-240.95},0).wait(27).to({scaleX:1.19,scaleY:1.19,skewX:0,skewY:-180,x:140.85,y:-221},0).wait(1).to({scaleX:1.1898,scaleY:1.1898,skewX:1.5065,skewY:-178.4935,x:150.2,y:-214.5},0).to({_off:true},1).wait(3).to({_off:false,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},0).to({_off:true},3).wait(3).to({_off:false},0).to({startPosition:0},1).to({scaleX:1.1895,scaleY:1.1895,skewX:2.2629,skewY:-177.7371,x:154.7,y:-211.25},1).to({_off:true},1).wait(3).to({_off:false,scaleX:1.189,scaleY:1.189,skewX:-3.5596,skewY:-183.5596,x:117.8,y:-234.85},0).to({_off:true},1).wait(1).to({_off:false,scaleX:1.1895,scaleY:1.1895,skewX:2.2629,skewY:-177.7371,x:154.7,y:-211.25},0).to({_off:true},1).wait(3).to({_off:false,scaleX:1.1891,scaleY:1.1891,skewX:-5.2479,skewY:-185.2479,x:106.65,y:-240.95},0).wait(1).to({scaleX:1.19,scaleY:1.19,skewX:0,skewY:-180,x:140.85,y:-221},0).wait(1).to({scaleX:1.1898,scaleY:1.1898,skewX:1.5065,skewY:-178.4935,x:150.2,y:-214.5},0).to({_off:true},1).wait(3).to({_off:false,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},0).to({_off:true},3).wait(3).to({_off:false},0).to({startPosition:0},1).to({scaleX:1.1895,scaleY:1.1895,skewX:2.2629,skewY:-177.7371,x:154.7,y:-211.25},1).to({_off:true},1).wait(3).to({_off:false,scaleX:1.189,scaleY:1.189,skewX:-3.5596,skewY:-183.5596,x:117.8,y:-234.85},0).to({_off:true},1).wait(1).to({_off:false,scaleX:1.1895,scaleY:1.1895,skewX:2.2629,skewY:-177.7371,x:154.7,y:-211.25},0).to({_off:true},1).wait(3).to({_off:false,scaleX:1.1891,scaleY:1.1891,skewX:-5.2479,skewY:-185.2479,x:106.65,y:-240.95},0).wait(1).to({startPosition:0},0).wait(8));
	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(32).to({_off:false},0).to({scaleX:1.1898,scaleY:1.1898,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},2).to({_off:true},1).wait(3).to({_off:false},0).to({_off:true},2).wait(3).to({_off:false},0).to({_off:true},3).wait(3).to({_off:false,scaleX:1.1895,scaleY:1.1895,skewX:0.7622,skewY:-179.2378,x:145.45,y:-217.7},0).to({_off:true},1).wait(33).to({_off:false,scaleX:1.1897,scaleY:1.1897,skewX:2.2588,skewY:-177.7412,x:154.9,y:-211.2},0).to({scaleX:1.1898,scaleY:1.1898,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},2).to({_off:true},1).wait(3).to({_off:false},0).to({_off:true},3).wait(3).to({_off:false,scaleX:1.1895,scaleY:1.1895,skewX:0.7622,skewY:-179.2378,x:145.45,y:-217.7},0).to({scaleX:1.1892,scaleY:1.1892,skewX:-2.0574,skewY:-182.0574,x:127.55,y:-229.05},2).to({_off:true},1).wait(1).to({_off:false,scaleX:1.1891,scaleY:1.1891,skewX:-5.2479,skewY:-185.2479,x:106.65,y:-240.95},0).to({_off:true},2).wait(3).to({_off:false},0).to({_off:true},3).wait(3).to({_off:false},0).to({_off:true},3).wait(3).to({_off:false},0).to({_off:true},3).wait(8).to({_off:false,scaleX:1.1897,scaleY:1.1897,skewX:2.2588,skewY:-177.7412,x:154.9,y:-211.2},0).to({scaleX:1.1898,scaleY:1.1898,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},2).to({_off:true},1).wait(3).to({_off:false},0).to({_off:true},3).wait(3).to({_off:false,scaleX:1.1895,scaleY:1.1895,skewX:0.7622,skewY:-179.2378,x:145.45,y:-217.7},0).to({_off:true},1).wait(22).to({_off:false,scaleX:1.1897,scaleY:1.1897,skewX:2.2588,skewY:-177.7412,x:154.9,y:-211.2},0).to({scaleX:1.1898,scaleY:1.1898,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},2).to({_off:true},1).wait(3).to({_off:false},0).to({_off:true},3).wait(3).to({_off:false,scaleX:1.1895,scaleY:1.1895,skewX:0.7622,skewY:-179.2378,x:145.45,y:-217.7},0).to({scaleX:1.1892,scaleY:1.1892,skewX:-2.0574,skewY:-182.0574,x:127.55,y:-229.05},2).to({_off:true},1).wait(1).to({_off:false,scaleX:1.1891,scaleY:1.1891,skewX:-5.2479,skewY:-185.2479,x:106.65,y:-240.95},0).to({_off:true},1).wait(1).to({_off:false,scaleX:1.1895,scaleY:1.1895,skewX:0.7622,skewY:-179.2378,x:145.45,y:-217.7},0).to({scaleX:1.1892,scaleY:1.1892,skewX:-2.0574,skewY:-182.0574,x:127.55,y:-229.05},2).to({_off:true},1).wait(34).to({_off:false,scaleX:1.1891,scaleY:1.1891,skewX:-5.2479,skewY:-185.2479,x:106.65,y:-240.95},0).to({_off:true},2).wait(3).to({_off:false},0).to({_off:true},2).wait(3).to({_off:false,scaleX:1.1897,scaleY:1.1897,skewX:2.2588,skewY:-177.7412,x:154.9,y:-211.2},0).to({scaleX:1.1898,scaleY:1.1898,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},2).to({_off:true},1).wait(3).to({_off:false},0).to({_off:true},3).wait(5).to({_off:false,scaleX:1.1895,scaleY:1.1895,skewX:0.7622,skewY:-179.2378,x:145.45,y:-217.7},0).to({scaleX:1.1892,scaleY:1.1892,skewX:-2.0574,skewY:-182.0574,x:127.55,y:-229.05},2).to({_off:true},1).wait(1).to({_off:false,scaleX:1.1891,scaleY:1.1891,skewX:-5.2479,skewY:-185.2479,x:106.65,y:-240.95},0).to({_off:true},1).wait(1).to({_off:false,scaleX:1.1895,scaleY:1.1895,skewX:0.7622,skewY:-179.2378,x:145.45,y:-217.7},0).to({scaleX:1.1892,scaleY:1.1892,skewX:-2.0574,skewY:-182.0574,x:127.55,y:-229.05},2).to({_off:true},1).wait(29).to({_off:false,scaleX:1.1897,scaleY:1.1897,skewX:2.2588,skewY:-177.7412,x:154.9,y:-211.2},0).to({scaleX:1.1898,scaleY:1.1898,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},2).to({_off:true},1).wait(3).to({_off:false},0).to({_off:true},3).wait(3).to({_off:false,scaleX:1.1895,scaleY:1.1895,skewX:0.7622,skewY:-179.2378,x:145.45,y:-217.7},0).to({scaleX:1.1892,scaleY:1.1892,skewX:-2.0574,skewY:-182.0574,x:127.55,y:-229.05},2).to({_off:true},1).wait(1).to({_off:false,scaleX:1.1891,scaleY:1.1891,skewX:-5.2479,skewY:-185.2479,x:106.65,y:-240.95},0).to({_off:true},1).wait(1).to({_off:false,scaleX:1.1895,scaleY:1.1895,skewX:0.7622,skewY:-179.2378,x:145.45,y:-217.7},0).to({scaleX:1.1892,scaleY:1.1892,skewX:-2.0574,skewY:-182.0574,x:127.55,y:-229.05},2).to({_off:true},1).wait(3).to({_off:false,scaleX:1.1897,scaleY:1.1897,skewX:2.2588,skewY:-177.7412,x:154.9,y:-211.2},0).to({scaleX:1.1898,scaleY:1.1898,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},2).to({_off:true},1).wait(3).to({_off:false},0).to({_off:true},3).wait(3).to({_off:false,scaleX:1.1895,scaleY:1.1895,skewX:0.7622,skewY:-179.2378,x:145.45,y:-217.7},0).to({scaleX:1.1892,scaleY:1.1892,skewX:-2.0574,skewY:-182.0574,x:127.55,y:-229.05},2).to({_off:true},1).wait(1).to({_off:false,scaleX:1.1891,scaleY:1.1891,skewX:-5.2479,skewY:-185.2479,x:106.65,y:-240.95},0).to({_off:true},1).wait(1).to({_off:false,scaleX:1.1895,scaleY:1.1895,skewX:0.7622,skewY:-179.2378,x:145.45,y:-217.7},0).to({scaleX:1.1892,scaleY:1.1892,skewX:-2.0574,skewY:-182.0574,x:127.55,y:-229.05},2).to({_off:true},1).wait(9));

	// Layer 6
	this.instance_6 = new lib.shape90("synched",0);
	this.instance_6.setTransform(143.2,-219.35,1.19,1.19,0,0.2814,-179.7186);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({scaleX:1.1899,scaleY:1.1899,skewX:0.7531,skewY:-179.2469,x:145.55,y:-217.75},1).wait(30).to({scaleX:1.1897,scaleY:1.1897,skewX:1.5022,skewY:-178.4978,x:150.15,y:-214.45},0).to({scaleX:1.1896,scaleY:1.1896,skewX:3.0116,skewY:-176.9884,x:159.4,y:-207.85},2).wait(1).to({scaleX:1.1898,scaleY:1.1898,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},0).to({startPosition:0},6).to({startPosition:0},7).to({scaleX:1.1895,scaleY:1.1895,skewX:0.7622,skewY:-179.2378,x:145.45,y:-217.7},2).wait(1).to({scaleX:1.19,scaleY:1.19,skewX:0,skewY:-180,x:140.85,y:-221},0).wait(32).to({scaleX:1.1897,scaleY:1.1897,skewX:1.5022,skewY:-178.4978,x:150.15,y:-214.45},0).to({scaleX:1.1896,scaleY:1.1896,skewX:3.0116,skewY:-176.9884,x:159.4,y:-207.85},2).wait(1).to({scaleX:1.1898,scaleY:1.1898,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},0).to({startPosition:0},8).to({scaleX:1.1895,scaleY:1.1895,skewX:0.7622,skewY:-179.2378,x:145.45,y:-217.7},2).to({scaleX:1.1894,scaleY:1.1894,skewX:-0.555,skewY:-180.555,x:137.2,y:-223.2},1).to({scaleX:1.189,scaleY:1.189,skewX:-3.5596,skewY:-183.5596,x:117.8,y:-234.85},2).wait(1).to({scaleX:1.1891,scaleY:1.1891,skewX:-5.2479,skewY:-185.2479,x:106.65,y:-240.95},0).wait(20).to({startPosition:0},0).to({scaleX:1.19,scaleY:1.19,skewX:0,skewY:-180,x:140.85,y:-221},1).to({scaleX:1.1899,scaleY:1.1899,skewX:0.7531,skewY:-179.2469,x:145.55,y:-217.75},1).to({scaleX:1.1896,scaleY:1.1896,skewX:3.0116,skewY:-176.9884,x:159.4,y:-207.85},3).wait(1).to({scaleX:1.1898,scaleY:1.1898,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},0).to({startPosition:0},8).to({scaleX:1.1895,scaleY:1.1895,skewX:0.7622,skewY:-179.2378,x:145.45,y:-217.7},2).wait(1).to({scaleX:1.19,scaleY:1.19,skewX:0,skewY:-180,x:140.85,y:-221},0).wait(1).to({startPosition:0},0).wait(23).to({scaleX:1.1897,scaleY:1.1897,skewX:1.5022,skewY:-178.4978,x:150.15,y:-214.45},0).to({scaleX:1.1896,scaleY:1.1896,skewX:3.0116,skewY:-176.9884,x:159.4,y:-207.85},2).wait(1).to({scaleX:1.1898,scaleY:1.1898,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},0).to({startPosition:0},8).to({scaleX:1.1895,scaleY:1.1895,skewX:0.7622,skewY:-179.2378,x:145.45,y:-217.7},2).to({scaleX:1.1894,scaleY:1.1894,skewX:-0.555,skewY:-180.555,x:137.2,y:-223.2},1).to({scaleX:1.189,scaleY:1.189,skewX:-3.5596,skewY:-183.5596,x:117.8,y:-234.85},2).wait(1).to({scaleX:1.1891,scaleY:1.1891,skewX:-5.2479,skewY:-185.2479,x:106.65,y:-240.95},0).to({scaleX:1.1898,scaleY:1.1898,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},1).to({scaleX:1.1895,scaleY:1.1895,skewX:0.7622,skewY:-179.2378,x:145.45,y:-217.7},1).to({scaleX:1.1894,scaleY:1.1894,skewX:-0.555,skewY:-180.555,x:137.2,y:-223.2},1).to({scaleX:1.189,scaleY:1.189,skewX:-3.5596,skewY:-183.5596,x:117.8,y:-234.85},2).wait(34).to({scaleX:1.1891,scaleY:1.1891,skewX:-5.2479,skewY:-185.2479,x:106.65,y:-240.95},0).wait(1).to({scaleX:1.189,scaleY:1.189,skewX:-4.3131,skewY:-184.3131,x:111.55,y:-238.05},0).to({scaleX:1.19,scaleY:1.19,skewX:0,skewY:-180,x:140.85,y:-221},6).wait(1).to({startPosition:0},0).wait(1).to({scaleX:1.1897,scaleY:1.1897,skewX:1.5022,skewY:-178.4978,x:150.15,y:-214.45},0).to({scaleX:1.1896,scaleY:1.1896,skewX:3.0116,skewY:-176.9884,x:159.4,y:-207.85},2).wait(1).to({scaleX:1.1898,scaleY:1.1898,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},0).to({startPosition:0},8).to({scaleX:1.1895,scaleY:1.1895,skewX:0.7622,skewY:-179.2378,x:145.45,y:-217.7},2).to({scaleX:1.1894,scaleY:1.1894,skewX:-0.555,skewY:-180.555,x:137.2,y:-223.2},3).to({scaleX:1.189,scaleY:1.189,skewX:-3.5596,skewY:-183.5596,x:117.8,y:-234.85},2).wait(1).to({scaleX:1.1891,scaleY:1.1891,skewX:-5.2479,skewY:-185.2479,x:106.65,y:-240.95},0).to({scaleX:1.1898,scaleY:1.1898,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},1).to({scaleX:1.1895,scaleY:1.1895,skewX:0.7622,skewY:-179.2378,x:145.45,y:-217.7},1).to({scaleX:1.1894,scaleY:1.1894,skewX:-0.555,skewY:-180.555,x:137.2,y:-223.2},1).to({scaleX:1.189,scaleY:1.189,skewX:-3.5596,skewY:-183.5596,x:117.8,y:-234.85},2).wait(1).to({scaleX:1.19,scaleY:1.19,skewX:0,skewY:-180,x:140.85,y:-221},0).wait(27).to({scaleX:1.1897,scaleY:1.1897,skewX:1.5022,skewY:-178.4978,x:150.15,y:-214.45},0).to({scaleX:1.1896,scaleY:1.1896,skewX:3.0116,skewY:-176.9884,x:159.4,y:-207.85},2).wait(1).to({scaleX:1.1898,scaleY:1.1898,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},0).to({startPosition:0},8).to({scaleX:1.1895,scaleY:1.1895,skewX:0.7622,skewY:-179.2378,x:145.45,y:-217.7},2).to({scaleX:1.1894,scaleY:1.1894,skewX:-0.555,skewY:-180.555,x:137.2,y:-223.2},1).to({scaleX:1.189,scaleY:1.189,skewX:-3.5596,skewY:-183.5596,x:117.8,y:-234.85},2).wait(1).to({scaleX:1.1891,scaleY:1.1891,skewX:-5.2479,skewY:-185.2479,x:106.65,y:-240.95},0).to({scaleX:1.1898,scaleY:1.1898,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},1).to({scaleX:1.1895,scaleY:1.1895,skewX:0.7622,skewY:-179.2378,x:145.45,y:-217.7},1).to({scaleX:1.1894,scaleY:1.1894,skewX:-0.555,skewY:-180.555,x:137.2,y:-223.2},1).to({scaleX:1.189,scaleY:1.189,skewX:-3.5596,skewY:-183.5596,x:117.8,y:-234.85},2).wait(1).to({scaleX:1.19,scaleY:1.19,skewX:0,skewY:-180,x:140.85,y:-221},0).wait(1).to({scaleX:1.1897,scaleY:1.1897,skewX:1.5022,skewY:-178.4978,x:150.15,y:-214.45},0).to({scaleX:1.1896,scaleY:1.1896,skewX:3.0116,skewY:-176.9884,x:159.4,y:-207.85},2).wait(1).to({scaleX:1.1898,scaleY:1.1898,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},0).to({startPosition:0},8).to({scaleX:1.1895,scaleY:1.1895,skewX:0.7622,skewY:-179.2378,x:145.45,y:-217.7},2).to({scaleX:1.1894,scaleY:1.1894,skewX:-0.555,skewY:-180.555,x:137.2,y:-223.2},1).to({scaleX:1.189,scaleY:1.189,skewX:-3.5596,skewY:-183.5596,x:117.8,y:-234.85},2).wait(1).to({scaleX:1.1891,scaleY:1.1891,skewX:-5.2479,skewY:-185.2479,x:106.65,y:-240.95},0).to({scaleX:1.1898,scaleY:1.1898,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},1).to({scaleX:1.1895,scaleY:1.1895,skewX:0.7622,skewY:-179.2378,x:145.45,y:-217.7},1).to({scaleX:1.1894,scaleY:1.1894,skewX:-0.555,skewY:-180.555,x:137.2,y:-223.2},1).to({scaleX:1.189,scaleY:1.189,skewX:-3.5596,skewY:-183.5596,x:117.8,y:-234.85},2).wait(1).to({scaleX:1.19,scaleY:1.19,skewX:0,skewY:-180,x:140.85,y:-221},0).wait(1).to({startPosition:0},0).wait(8));

	// Layer 7
	this.instance_7 = new lib.shape89("synched",0);
	this.instance_7.setTransform(-101.75,183.95,1.19,1.19,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(333));

	// Layer 8
	this.instance_8 = new lib.shape88("synched",0);
	this.instance_8.setTransform(-103.4,231.7,1.19,1.19,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(333));

	// Layer 9
	this.instance_9 = new lib.shape87("synched",0);
	this.instance_9.setTransform(-124.1,253.45,1.19,1.19,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(333));

	// Layer 10
	this.instance_10 = new lib.shape86("synched",0);
	this.instance_10.setTransform(-125.8,288.4,1.19,1.19,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(333));

	// Layer 11
	this.instance_11 = new lib.shape85("synched",0);
	this.instance_11.setTransform(-112.9,317.45,1.19,1.19,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(333));

	// Layer 12
	this.instance_12 = new lib.shape84("synched",0);
	this.instance_12.setTransform(-84.95,247.85,1.19,1.19,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(333));

	// Layer 13
	this.instance_13 = new lib.shape83("synched",0);
	this.instance_13.setTransform(-87.55,288.75,1.19,1.19,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(333));

	// Layer 14
	this.instance_14 = new lib.shape82("synched",0);
	this.instance_14.setTransform(-76.15,317.45,1.19,1.19,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(333));

	// Layer 15
	this.instance_15 = new lib.shape81("synched",0);
	this.instance_15.setTransform(-53.35,247.8,1.1888,1.1888,0,-10.0246,169.9755);

	this.instance_16 = new lib.shape149("synched",0);
	this.instance_16.setTransform(-24.85,232.9,1.1885,1.1885,0,-62.9316,117.0684);
	this.instance_16._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(30).to({scaleX:1.187,scaleY:1.187,skewX:-20.0509,skewY:159.9491,x:-47.75,y:245.15},0).to({scaleX:1.1869,scaleY:1.1869,skewX:-50.3852,skewY:129.6148,x:-31.25,y:237.4},3).to({_off:true},1).wait(19).to({_off:false,scaleX:1.19,scaleY:1.19,skewX:0,skewY:180,x:-58.9,y:250.5},2).wait(57).to({scaleX:1.187,scaleY:1.187,skewX:-20.0509,skewY:159.9491,x:-47.75,y:245.15},0).to({scaleX:1.1869,scaleY:1.1869,skewX:-50.3852,skewY:129.6148,x:-31.25,y:237.4},3).to({_off:true},1).wait(19).to({_off:false,scaleX:1.19,scaleY:1.19,skewX:0,skewY:180,x:-58.9,y:250.5},2).wait(1).to({startPosition:0},0).wait(195));
	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(34).to({_off:false},0).to({startPosition:0},15).to({scaleX:1.1869,scaleY:1.1869,skewX:-52.4154,skewY:127.5846,x:-30.05,y:236.65},1).to({scaleX:1.1882,scaleY:1.1882,skewX:-20.8292,skewY:159.1708,x:-47.05,y:246.1},3).to({_off:true,scaleX:1.19,scaleY:1.19,skewX:0,skewY:180,x:-58.9,y:250.5},2).wait(61).to({_off:false,scaleX:1.1885,scaleY:1.1885,skewX:-62.9316,skewY:117.0684,x:-24.85,y:232.9},0).to({startPosition:0},15).to({scaleX:1.1869,scaleY:1.1869,skewX:-52.4154,skewY:127.5846,x:-30.05,y:236.65},1).to({scaleX:1.1882,scaleY:1.1882,skewX:-20.8292,skewY:159.1708,x:-47.05,y:246.1},3).to({_off:true,scaleX:1.19,scaleY:1.19,skewX:0,skewY:180,x:-58.9,y:250.5},2).wait(196));

	// Layer 16
	this.instance_17 = new lib.shape80("synched",0);
	this.instance_17.setTransform(-59.25,216.85,1.1889,1.1889,0,-6.2587,173.7413);

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(30).to({scaleX:1.1874,scaleY:1.1874,skewX:-12.5179,skewY:167.4821,x:-56.65,y:217.4},0).to({scaleX:1.1865,scaleY:1.1865,skewX:-31.3554,skewY:148.6446,x:-49.15,y:219},3).wait(1).to({scaleX:1.1878,scaleY:1.1878,skewX:-39.338,skewY:140.662,x:-46.3,y:218.95},0).to({startPosition:0},15).to({scaleX:1.1864,scaleY:1.1864,skewX:-32.8138,skewY:147.1862,x:-48.5,y:218.85},1).to({scaleX:1.1893,scaleY:1.1893,skewX:-6.5156,skewY:173.4844,x:-59,y:217.25},4).wait(1).to({scaleX:1.19,scaleY:1.19,skewX:0,skewY:180,x:-61.85,y:216.35},0).wait(57).to({scaleX:1.1874,scaleY:1.1874,skewX:-12.5179,skewY:167.4821,x:-56.65,y:217.4},0).to({scaleX:1.1865,scaleY:1.1865,skewX:-31.3554,skewY:148.6446,x:-49.15,y:219},3).wait(1).to({scaleX:1.1878,scaleY:1.1878,skewX:-39.338,skewY:140.662,x:-46.3,y:218.95},0).to({startPosition:0},15).to({scaleX:1.1864,scaleY:1.1864,skewX:-32.8138,skewY:147.1862,x:-48.5,y:218.85},1).to({scaleX:1.1893,scaleY:1.1893,skewX:-6.5156,skewY:173.4844,x:-59,y:217.25},4).wait(1).to({scaleX:1.19,scaleY:1.19,skewX:0,skewY:180,x:-61.85,y:216.35},0).wait(1).to({startPosition:0},0).wait(195));

	// Layer 17
	this.instance_18 = new lib.shape79("synched",0);
	this.instance_18.setTransform(-68.6,173.8,1.19,1.19,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(333));

	// Layer 22
	this.instance_19 = new lib.bg1("synched",0);
	this.instance_19.setTransform(89.15,67.05,3,3);

	this.timeline.addTween(cjs.Tween.get(this.instance_19).wait(5).to({scaleY:3.2376},0).wait(328));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-301.4,-217.9,786.3,620.4);


(lib.butten_back_g_d3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.instance = new lib.butten_back_g_d1("synched",0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.butten_back_g_d3, new cjs.Rectangle(-24.8,-24.9,49.6,49.8), null);


(lib.text70_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.instance_1 = new lib.ZapfDingbats_129_1("synched",0);
	this.instance_1.setTransform(0,58.35,1.3725,1.3725);
	this.instance_1.filters = [new cjs.ColorFilter(1, 1, 1, 1, 102, 102, 102, 255)];
	this.instance_1.cache(0,-29,43,24);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.text70_1, new cjs.Rectangle(2.5,20.6,53.7,26.9), null);


(lib.sprite71_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Mask Layer 7 (mask)
	var mask_3 = new cjs.Shape();
	mask_3._off = true;
	mask_3.graphics.p("AuZM3QkmiqiFk6Qg7iNANiYQAZkcEWhNICngZQETgcEJhGQCNgmCLguQA+gWBBAKQDiAYDVBQQAgAMAigEQCVgJAxgaQBCgiA9h5QAcg3CehjIDUiBQAIANAjAXQAiAYAIAMQBGBtgKCnQgFBSguDTQgHAhgXAaQjGDij5CyQkVDFkxCTQktCSk9BvIh6AsQhpAqhmAAQiFAAh/hJg");
	mask_3.setTransform(61.5131,30.0409);

	// Masked Layer 8 - 7
	this.instance_4 = new lib.text70_1();
	this.instance_4.setTransform(200.4,-60.8,0.9777,0.9777,88.7739);

	var maskedShapeInstanceList = [this.instance_4];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_3;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({scaleX:0.9784,scaleY:0.9784,rotation:142.7495,x:175.2,y:43.95},81).wait(1));

	// Mask Layer 4 (mask)
	var mask_4 = new cjs.Shape();
	mask_4._off = true;
	mask_4.graphics.p("AuZM3QkmiqiFk6Qg7iNANiYQAZkcEWhNICngZQETgcEJhGQCNgmCLguQA+gWBBAKQDiAYDVBQQAgAMAigEQCVgJAxgaQBCgiA9h5QAcg3CehjIDUiBQAIANAjAXQAiAYAIAMQBGBtgKCnQgFBSguDTQgHAhgXAaQjGDij5CyQkVDFkxCTQktCSk9BvIh6AsQhpAqhmAAQiFAAh/hJg");
	mask_4.setTransform(61.5131,30.0409);

	// Masked Layer 5 - 4
	this.instance_5 = new lib.text70_1();
	this.instance_5.setTransform(68.8,97.2,0.9842,0.9842,-174.7502);

	var maskedShapeInstanceList = [this.instance_5];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_4;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({scaleX:1.0009,scaleY:0.9752,rotation:0,skewX:-138.8126,skewY:-139.3498,x:12.8,y:86.5},37).to({scaleX:1.0156,scaleY:0.9715,skewX:-113.0187,skewY:-114.024,x:-27.35,y:68.5},44).wait(1));

	// Mask Layer 1 (mask)
	var mask_5 = new cjs.Shape();
	mask_5._off = true;
	mask_5.graphics.p("AuZM3QkmiqiFk6Qg7iNANiYQAZkcEWhNICngZQETgcEJhGQCNgmCLguQA+gWBBAKQDiAYDVBQQAgAMAigEQCVgJAxgaQBCgiA9h5QAcg3CehjIDUiBQAIANAjAXQAiAYAIAMQBGBtgKCnQgFBSguDTQgHAhgXAaQjGDij5CyQkVDFkxCTQktCSk9BvIh6AsQhpAqhmAAQiFAAh/hJg");
	mask_5.setTransform(61.5131,30.0409);

	// Masked Layer 2 - 1
	this.instance_6 = new lib.text70_1();
	this.instance_6.setTransform(168.9,55.8,0.9792,0.9792,150.9258);

	var maskedShapeInstanceList = [this.instance_6];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_5;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({scaleX:0.9783,scaleY:0.9783,rotation:153.7575,x:161.85,y:59.55},1).to({scaleX:0.9834,scaleY:0.9834,rotation:179.5448,x:94.45,y:91.25},39).to({scaleX:0.9842,scaleY:0.9842,rotation:185.2498,x:78.55,y:97.45},41).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-32.1,-57.9,213.5,135);


(lib.button140 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 4
	this.instance = new lib.text20Over();
	this.instance.setTransform(-72.75,-26.65);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({_off:false},0).to({_off:true},1).wait(2));

	// Layer 3
	this.instance_1 = new lib.shape19Over("synched",0);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({_off:false},0).to({_off:true},1).wait(2));

	// Layer 2
	this.instance_2 = new lib.shape18Up("synched",0);

	this.instance_3 = new lib.shape22Down("synched",0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2}]}).to({state:[]},1).to({state:[{t:this.instance_3}]},1).to({state:[]},1).wait(1));

	// Layer 1
	this.instance_4 = new lib.shape21DownHit("synched",0);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(2).to({_off:false},0).wait(1).to({startPosition:0},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-41.9,-31,82,43);


(lib.button139 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 4
	this.instance = new lib.text14Over();
	this.instance.setTransform(-105.9,-26.65);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({_off:false},0).to({_off:true},1).wait(2));

	// Layer 3
	this.instance_1 = new lib.shape13Over("synched",0);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({_off:false},0).to({_off:true},1).wait(2));

	// Layer 2
	this.instance_2 = new lib.shape12Up("synched",0);

	this.instance_3 = new lib.shape16Down("synched",0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2}]}).to({state:[]},1).to({state:[{t:this.instance_3}]},1).to({state:[]},1).wait(1));

	// Layer 1
	this.instance_4 = new lib.shape15DownHit("synched",0);
	this.instance_4.setTransform(0,0,1.2,1.2);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(2).to({_off:false},0).wait(1).to({startPosition:0},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-83.7,-31,100.80000000000001,43);


(lib.BANNER33 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Path();
	this.instance.setTransform(217.6,44.8,1,1,180,0,0,350.1,32.6);
	this.instance.alpha = 0.8008;

	this.instance_1 = new lib.Path_3();
	this.instance_1.setTransform(-261.55,84.35,1,1,0,0,0,350.1,32.6);
	this.instance_1.alpha = 0.8008;

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#41C0CB").s().p("EgxsALzIqBr0IKBrxMBtaAAAIAAXlg");
	this.shape.setTransform(229.55,57.875);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AhNFgIg5g2IBRoCIBrAAIBSICQgcAbgeAbQg9A2gRAAQgQAAg9g2gAhQjzQgOgUgNgYQgbgvAAgRQgBg2CHAAQCHAAABA2QAAARgbAvIgbAsg");
	this.shape_1.setTransform(-5.2,52.7);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#2F878F").s().p("AlSDBIAAwSIKlC+IAAXlg");
	this.shape_2.setTransform(645.6,67.375,1,1,180);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#8FBE01").s().p("Eg7sALWIAA2rMBtZAAAIKBK7IqBLwg");
	this.shape_3.setTransform(-229.5,60.225);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#6A8C00").s().p("AlShRIKls6IAAWuIqlFog");
	this.shape_4.setTransform(-645.55,78.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape},{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-679.4,-17.6,1358.9,186.5);


(lib.ksdksdfksdfskfeds = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 2
	this.instance = new lib.shape146("synched",0);
	this.instance.setTransform(-146.05,257.85,1.19,1.19);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(14).to({_off:false},0).wait(210));

	// Layer 3
	this.instance_1 = new lib.shape93("synched",0);
	this.instance_1.setTransform(-151,228,1.19,1.19,0,0,180);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(14).to({_off:false},0).wait(210));

	// Layer 4
	this.instance_2 = new lib.shape92("synched",0);
	this.instance_2.setTransform(-146.35,188.35,1.19,1.19,0,0,180);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(14).to({_off:false},0).wait(210));

	// Layer 5
	this.instance_3 = new lib.shape91("synched",0);
	this.instance_3.setTransform(147.1,-216.65,1.1898,1.1898,0,1.0016,-178.9984);
	this.instance_3._off = true;

	this.instance_4 = new lib.shape148("synched",0);
	this.instance_4.setTransform(154.9,-211.2,1.1897,1.1897,0,2.2588,-177.7412);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(14).to({_off:false},0).wait(13).to({skewX:1.5065,skewY:-178.4935,x:150.2,y:-214.5},0).to({_off:true},1).wait(3).to({_off:false,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},0).to({_off:true},3).wait(3).to({_off:false},0).to({startPosition:0},1).to({scaleX:1.1895,scaleY:1.1895,skewX:2.2629,skewY:-177.7371,x:154.7,y:-211.25},1).to({_off:true},1).to({_off:false,scaleX:1.1898,scaleY:1.1898,skewX:1.5065,skewY:-178.4935,x:150.2,y:-214.5},1).to({_off:true},1).wait(3).to({_off:false,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},0).wait(2).to({scaleX:1.1895,scaleY:1.1895,skewX:2.2629,skewY:-177.7371,x:154.7,y:-211.25},0).to({_off:true},1).wait(1).to({_off:false,scaleX:1.19,scaleY:1.19,skewX:0,skewY:-180,x:140.85,y:-221},0).wait(37).to({scaleX:1.1898,scaleY:1.1898,skewX:1.5065,skewY:-178.4935,x:150.2,y:-214.5},0).to({_off:true},1).wait(3).to({_off:false,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},0).to({_off:true},3).wait(3).to({_off:false},0).to({startPosition:0},1).to({scaleX:1.1895,scaleY:1.1895,skewX:2.2629,skewY:-177.7371,x:154.7,y:-211.25},1).to({_off:true},1).wait(3).to({_off:false,scaleX:1.189,scaleY:1.189,skewX:-3.5596,skewY:-183.5596,x:117.8,y:-234.85},0).to({_off:true},1).wait(2).to({_off:false,scaleX:1.1891,scaleY:1.1891,skewX:-5.2479,skewY:-185.2479,x:106.65,y:-240.95},0).to({_off:true},3).wait(3).to({_off:false},0).to({_off:true},3).wait(3).to({_off:false},0).to({_off:true},3).wait(3).to({_off:false},0).to({scaleX:1.19,scaleY:1.19,skewX:0,skewY:-180,x:140.85,y:-221},1).to({scaleX:1.1898,scaleY:1.1898,skewX:1.5065,skewY:-178.4935,x:150.2,y:-214.5},2).to({_off:true},5).wait(3).to({_off:false,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},0).to({_off:true},3).wait(3).to({_off:false},0).to({startPosition:0},1).to({scaleX:1.1895,scaleY:1.1895,skewX:2.2629,skewY:-177.7371,x:154.7,y:-211.25},1).to({_off:true},1).wait(1).to({_off:false,scaleX:1.19,scaleY:1.19,skewX:0,skewY:-180,x:140.85,y:-221},0).wait(1).to({startPosition:0},0).wait(29).to({scaleX:1.1898,scaleY:1.1898,skewX:1.5065,skewY:-178.4935,x:150.2,y:-214.5},0).to({_off:true},1).wait(3).to({_off:false,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},0).to({_off:true},3).wait(3).to({_off:false},0).to({startPosition:0},1).to({scaleX:1.1895,scaleY:1.1895,skewX:2.2629,skewY:-177.7371,x:154.7,y:-211.25},1).to({_off:true},1).to({_off:false},1).to({_off:true},1).wait(3).to({_off:false,scaleX:1.189,scaleY:1.189,skewX:-3.5596,skewY:-183.5596,x:117.8,y:-234.85},0).to({_off:true},1).wait(2).to({_off:false,scaleX:1.1891,scaleY:1.1891,skewX:-5.2479,skewY:-185.2479,x:106.65,y:-240.95},0).to({_off:true},3).wait(2).to({_off:false,scaleX:1.19,scaleY:1.19,skewX:0,skewY:-180,x:140.85,y:-221},0).wait(1).to({scaleX:1.1891,scaleY:1.1891,skewX:-5.2479,skewY:-185.2479,x:106.65,y:-240.95},0).wait(23));
	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(28).to({_off:false},0).to({scaleX:1.1898,scaleY:1.1898,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},2).to({_off:true},1).wait(3).to({_off:false},0).to({_off:true},3).wait(3).to({_off:false,scaleX:1.1895,scaleY:1.1895,skewX:0.7622,skewY:-179.2378,x:145.45,y:-217.7},0).to({_off:true,scaleX:1.1898,scaleY:1.1898,skewX:1.5065,skewY:-178.4935,x:150.2,y:-214.5},1).wait(1).to({_off:false,scaleX:1.1897,scaleY:1.1897,skewX:2.2588,skewY:-177.7412,x:154.9,y:-211.2},0).to({scaleX:1.1898,scaleY:1.1898,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},2).to({_off:true},1).wait(3).to({_off:false,scaleX:1.1895,scaleY:1.1895,skewX:0.7622,skewY:-179.2378,x:145.45,y:-217.7},0).to({_off:true},1).wait(38).to({_off:false,scaleX:1.1897,scaleY:1.1897,skewX:2.2588,skewY:-177.7412,x:154.9,y:-211.2},0).to({scaleX:1.1898,scaleY:1.1898,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},2).to({_off:true},1).wait(3).to({_off:false},0).to({_off:true},3).wait(3).to({_off:false,scaleX:1.1895,scaleY:1.1895,skewX:0.7622,skewY:-179.2378,x:145.45,y:-217.7},0).to({scaleX:1.1892,scaleY:1.1892,skewX:-2.0574,skewY:-182.0574,x:127.55,y:-229.05},2).to({_off:true},1).wait(1).to({_off:false,scaleX:1.1891,scaleY:1.1891,skewX:-5.2479,skewY:-185.2479,x:106.65,y:-240.95},0).to({_off:true},2).wait(3).to({_off:false},0).to({_off:true},3).wait(3).to({_off:false},0).to({_off:true},3).wait(3).to({_off:false},0).to({_off:true},3).wait(8).to({_off:false,scaleX:1.1897,scaleY:1.1897,skewX:2.2588,skewY:-177.7412,x:154.9,y:-211.2},0).to({scaleX:1.1898,scaleY:1.1898,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},2).to({_off:true},1).wait(3).to({_off:false},0).to({_off:true},3).wait(3).to({_off:false,scaleX:1.1895,scaleY:1.1895,skewX:0.7622,skewY:-179.2378,x:145.45,y:-217.7},0).to({_off:true},1).wait(31).to({_off:false,scaleX:1.1897,scaleY:1.1897,skewX:2.2588,skewY:-177.7412,x:154.9,y:-211.2},0).to({scaleX:1.1898,scaleY:1.1898,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},2).to({_off:true},1).wait(3).to({_off:false},0).to({_off:true},3).wait(3).to({_off:false,scaleX:1.1895,scaleY:1.1895,skewX:0.7622,skewY:-179.2378,x:145.45,y:-217.7},0).to({_off:true,skewX:2.2629,skewY:-177.7371,x:154.7,y:-211.25},1).wait(1).to({_off:false,skewX:0.7622,skewY:-179.2378,x:145.45,y:-217.7},0).to({scaleX:1.1892,scaleY:1.1892,skewX:-2.0574,skewY:-182.0574,x:127.55,y:-229.05},2).to({_off:true},1).wait(1).to({_off:false,scaleX:1.1891,scaleY:1.1891,skewX:-5.2479,skewY:-185.2479,x:106.65,y:-240.95},0).to({_off:true},2).wait(3).to({_off:false},0).to({_off:true},2).wait(24));

	// Layer 6
	this.instance_5 = new lib.shape90("synched",0);
	this.instance_5.setTransform(145.55,-217.75,1.1899,1.1899,0,0.7531,-179.2469);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(14).to({_off:false},0).wait(13).to({scaleX:1.1897,scaleY:1.1897,skewX:1.5022,skewY:-178.4978,x:150.15,y:-214.45},0).to({scaleX:1.1896,scaleY:1.1896,skewX:3.0116,skewY:-176.9884,x:159.4,y:-207.85},2).wait(1).to({scaleX:1.1898,scaleY:1.1898,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},0).to({startPosition:0},8).to({scaleX:1.1895,scaleY:1.1895,skewX:0.7622,skewY:-179.2378,x:145.45,y:-217.7},2).to({scaleX:1.1899,scaleY:1.1899,skewX:0.7531,skewY:-179.2469,x:145.55,y:-217.75},1).to({scaleX:1.1896,scaleY:1.1896,skewX:3.0116,skewY:-176.9884,x:159.4,y:-207.85},2).wait(1).to({scaleX:1.1898,scaleY:1.1898,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},0).to({startPosition:0},3).to({scaleX:1.1895,scaleY:1.1895,skewX:0.7622,skewY:-179.2378,x:145.45,y:-217.7},1).wait(1).to({scaleX:1.19,scaleY:1.19,skewX:0,skewY:-180,x:140.85,y:-221},0).wait(37).to({scaleX:1.1897,scaleY:1.1897,skewX:1.5022,skewY:-178.4978,x:150.15,y:-214.45},0).to({scaleX:1.1896,scaleY:1.1896,skewX:3.0116,skewY:-176.9884,x:159.4,y:-207.85},2).wait(1).to({scaleX:1.1898,scaleY:1.1898,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},0).to({startPosition:0},8).to({scaleX:1.1895,scaleY:1.1895,skewX:0.7622,skewY:-179.2378,x:145.45,y:-217.7},2).to({scaleX:1.1894,scaleY:1.1894,skewX:-0.555,skewY:-180.555,x:137.2,y:-223.2},1).to({scaleX:1.189,scaleY:1.189,skewX:-3.5596,skewY:-183.5596,x:117.8,y:-234.85},2).wait(1).to({scaleX:1.1891,scaleY:1.1891,skewX:-5.2479,skewY:-185.2479,x:106.65,y:-240.95},0).to({startPosition:0},20).to({scaleX:1.19,scaleY:1.19,skewX:0,skewY:-180,x:140.85,y:-221},1).to({scaleX:1.1899,scaleY:1.1899,skewX:0.7531,skewY:-179.2469,x:145.55,y:-217.75},1).to({scaleX:1.1896,scaleY:1.1896,skewX:3.0116,skewY:-176.9884,x:159.4,y:-207.85},3).wait(1).to({scaleX:1.1898,scaleY:1.1898,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},0).to({startPosition:0},8).to({scaleX:1.1895,scaleY:1.1895,skewX:0.7622,skewY:-179.2378,x:145.45,y:-217.7},2).wait(1).to({scaleX:1.19,scaleY:1.19,skewX:0,skewY:-180,x:140.85,y:-221},0).wait(1).to({startPosition:0},0).wait(33).to({scaleX:1.1897,scaleY:1.1897,skewX:1.5022,skewY:-178.4978,x:150.15,y:-214.45},0).to({scaleX:1.1896,scaleY:1.1896,skewX:3.0116,skewY:-176.9884,x:159.4,y:-207.85},2).wait(1).to({scaleX:1.1898,scaleY:1.1898,skewX:3.8085,skewY:-176.1915,x:164.2,y:-204.35},0).to({startPosition:0},8).to({scaleX:1.1895,scaleY:1.1895,skewX:0.7622,skewY:-179.2378,x:145.45,y:-217.7},2).to({scaleX:1.1894,scaleY:1.1894,skewX:-0.555,skewY:-180.555,x:137.2,y:-223.2},1).to({scaleX:1.1895,scaleY:1.1895,skewX:0.7622,skewY:-179.2378,x:145.45,y:-217.7},1).to({scaleX:1.1894,scaleY:1.1894,skewX:-0.555,skewY:-180.555,x:137.2,y:-223.2},1).to({scaleX:1.189,scaleY:1.189,skewX:-3.5596,skewY:-183.5596,x:117.8,y:-234.85},2).wait(1).to({scaleX:1.1891,scaleY:1.1891,skewX:-5.2479,skewY:-185.2479,x:106.65,y:-240.95},0).to({scaleX:1.19,scaleY:1.19,skewX:0,skewY:-180,x:140.85,y:-221},7).wait(1).to({startPosition:0},0).wait(23));

	// Layer 7
	this.instance_6 = new lib.shape89("synched",0);
	this.instance_6.setTransform(-101.75,183.95,1.19,1.19,0,0,180);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(14).to({_off:false},0).wait(210));

	// Layer 8
	this.instance_7 = new lib.shape88("synched",0);
	this.instance_7.setTransform(-103.4,231.7,1.19,1.19,0,0,180);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(14).to({_off:false},0).wait(210));

	// Layer 9
	this.instance_8 = new lib.shape87("synched",0);
	this.instance_8.setTransform(-124.1,253.45,1.19,1.19,0,0,180);
	this.instance_8._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(14).to({_off:false},0).wait(210));

	// Layer 10
	this.instance_9 = new lib.shape86("synched",0);
	this.instance_9.setTransform(-125.8,288.4,1.19,1.19,0,0,180);
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(14).to({_off:false},0).wait(210));

	// Layer 11
	this.instance_10 = new lib.shape85("synched",0);
	this.instance_10.setTransform(-112.9,317.45,1.19,1.19,0,0,180);
	this.instance_10._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(14).to({_off:false},0).wait(210));

	// Layer 12
	this.instance_11 = new lib.shape84("synched",0);
	this.instance_11.setTransform(-84.95,247.85,1.19,1.19,0,0,180);
	this.instance_11._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(14).to({_off:false},0).wait(210));

	// Layer 13
	this.instance_12 = new lib.shape83("synched",0);
	this.instance_12.setTransform(-87.55,288.75,1.19,1.19,0,0,180);
	this.instance_12._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(14).to({_off:false},0).wait(210));

	// Layer 14
	this.instance_13 = new lib.shape82("synched",0);
	this.instance_13.setTransform(-76.15,317.45,1.19,1.19,0,0,180);
	this.instance_13._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(14).to({_off:false},0).wait(210));

	// Layer 15
	this.instance_14 = new lib.shape81("synched",0);
	this.instance_14.setTransform(-53.35,247.8,1.1888,1.1888,0,-10.0246,169.9755);
	this.instance_14._off = true;

	this.instance_15 = new lib.shape149("synched",0);
	this.instance_15.setTransform(-24.85,232.9,1.1885,1.1885,0,-62.9316,117.0684);
	this.instance_15._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(14).to({_off:false},0).wait(16).to({scaleX:1.187,scaleY:1.187,skewX:-20.0509,skewY:159.9491,x:-47.75,y:245.15},0).to({scaleX:1.1869,scaleY:1.1869,skewX:-50.3852,skewY:129.6148,x:-31.25,y:237.4},3).to({_off:true},1).wait(19).to({_off:false,scaleX:1.19,scaleY:1.19,skewX:0,skewY:180,x:-58.9,y:250.5},2).wait(57).to({scaleX:1.187,scaleY:1.187,skewX:-20.0509,skewY:159.9491,x:-47.75,y:245.15},0).to({scaleX:1.1869,scaleY:1.1869,skewX:-50.3852,skewY:129.6148,x:-31.25,y:237.4},3).to({_off:true},1).wait(19).to({_off:false,scaleX:1.19,scaleY:1.19,skewX:0,skewY:180,x:-58.9,y:250.5},2).wait(1).to({startPosition:0},0).wait(86));
	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(34).to({_off:false},0).to({startPosition:0},15).to({scaleX:1.1869,scaleY:1.1869,skewX:-52.4154,skewY:127.5846,x:-30.05,y:236.65},1).to({scaleX:1.1882,scaleY:1.1882,skewX:-20.8292,skewY:159.1708,x:-47.05,y:246.1},3).to({_off:true,scaleX:1.19,scaleY:1.19,skewX:0,skewY:180,x:-58.9,y:250.5},2).wait(61).to({_off:false,scaleX:1.1885,scaleY:1.1885,skewX:-62.9316,skewY:117.0684,x:-24.85,y:232.9},0).to({startPosition:0},15).to({scaleX:1.1869,scaleY:1.1869,skewX:-52.4154,skewY:127.5846,x:-30.05,y:236.65},1).to({scaleX:1.1882,scaleY:1.1882,skewX:-20.8292,skewY:159.1708,x:-47.05,y:246.1},3).to({_off:true,scaleX:1.19,scaleY:1.19,skewX:0,skewY:180,x:-58.9,y:250.5},2).wait(87));

	// Layer 16
	this.instance_16 = new lib.shape80("synched",0);
	this.instance_16.setTransform(-59.25,216.85,1.1889,1.1889,0,-6.2587,173.7413);
	this.instance_16._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(14).to({_off:false},0).wait(16).to({scaleX:1.1874,scaleY:1.1874,skewX:-12.5179,skewY:167.4821,x:-56.65,y:217.4},0).to({scaleX:1.1865,scaleY:1.1865,skewX:-31.3554,skewY:148.6446,x:-49.15,y:219},3).wait(1).to({scaleX:1.1878,scaleY:1.1878,skewX:-39.338,skewY:140.662,x:-46.3,y:218.95},0).to({startPosition:0},15).to({scaleX:1.1864,scaleY:1.1864,skewX:-32.8138,skewY:147.1862,x:-48.5,y:218.85},1).to({scaleX:1.1893,scaleY:1.1893,skewX:-6.5156,skewY:173.4844,x:-59,y:217.25},4).wait(1).to({scaleX:1.19,scaleY:1.19,skewX:0,skewY:180,x:-61.85,y:216.35},0).wait(57).to({scaleX:1.1874,scaleY:1.1874,skewX:-12.5179,skewY:167.4821,x:-56.65,y:217.4},0).to({scaleX:1.1865,scaleY:1.1865,skewX:-31.3554,skewY:148.6446,x:-49.15,y:219},3).wait(1).to({scaleX:1.1878,scaleY:1.1878,skewX:-39.338,skewY:140.662,x:-46.3,y:218.95},0).to({startPosition:0},15).to({scaleX:1.1864,scaleY:1.1864,skewX:-32.8138,skewY:147.1862,x:-48.5,y:218.85},1).to({scaleX:1.1893,scaleY:1.1893,skewX:-6.5156,skewY:173.4844,x:-59,y:217.25},4).wait(1).to({scaleX:1.19,scaleY:1.19,skewX:0,skewY:180,x:-61.85,y:216.35},0).wait(1).to({startPosition:0},0).wait(86));

	// Layer 17
	this.instance_17 = new lib.shape79("synched",0);
	this.instance_17.setTransform(-68.6,173.8,1.19,1.19,0,0,180);
	this.instance_17._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(14).to({_off:false},0).wait(210));

	// Layer 22
	this.instance_18 = new lib.bg1("synched",0);
	this.instance_18.setTransform(89.15,67.05,3,3);
	this.instance_18._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(14).to({_off:false},0).wait(210));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-301.4,-217.9,786.3,620.4);


(lib.zcsdsdsaddfsdfsfgsgf = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 6
	this.instance = new lib.shape119("synched",0);
	this.instance.setTransform(-25.3,4.5);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:393.05,y:627.9},22).to({_off:true},1).wait(42));

	// Layer 7
	this.instance_1 = new lib.shape6("synched",0);
	this.instance_1.setTransform(-2511.2,-765,9,9);
	this.instance_1._off = true;

	this.instance_2 = new lib.shape118("synched",0);
	this.instance_2.setTransform(39.45,-245.45);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(114).to({_off:false},0).to({scaleX:29.1109,scaleY:29.1109,x:-7966.8,y:-2641.25},9).to({_off:true},1).wait(80));
	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:739.85,y:-710.75},22).to({_off:true},1).wait(42));

	// Layer 8
	this.instance_3 = new lib.shape98("synched",0);
	this.instance_3.setTransform(-107.4,-28.4);
	this.instance_3._off = true;

	this.instance_4 = new lib.shape118("synched",0);
	this.instance_4.setTransform(-29.55,-235.45);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(114).to({_off:false},0).to({scaleX:3.2345,scaleY:3.2345,x:-191.6,y:-258.7},9).to({_off:true},1).wait(80));
	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:370.3,y:-657.2},22).to({_off:true},1).wait(42));

	// Layer 9
	this.instance_5 = new lib.shape118("synched",0);
	this.instance_5.setTransform(-97.55,-223.45);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:6.05,y:-592.95},22).to({_off:true},1).wait(42));

	// Layer 10
	this.instance_6 = new lib.shape97("synched",0);
	this.instance_6.setTransform(-0.55,-0.25,0.9949,1.0002);
	this.instance_6._off = true;

	this.instance_7 = new lib.shape118("synched",0);
	this.instance_7.setTransform(-166.55,-213.45);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(111).to({_off:false},0).to({scaleX:3,scaleY:3,x:202.3,y:90.6},3).to({_off:true},1).wait(89));
	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-363.5,y:-539.35},22).to({_off:true},1).wait(42));

	// Layer 11
	this.instance_8 = new lib.shape118("synched",0);
	this.instance_8.setTransform(-235.55,-201.45);
	this.instance_8._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-733.1,y:-475.1},22).to({_off:true},1).wait(42));

	// Layer 12
	this.instance_9 = new lib.shape118("synched",0);
	this.instance_9.setTransform(-304.55,-191.45);
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-1102.65,y:-421.55},22).to({_off:true},1).wait(42));

	// Layer 13
	this.instance_10 = new lib.shape117("synched",0);
	this.instance_10.setTransform(-647.55,-136.45);
	this.instance_10._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-2939.8,y:-127},22).to({_off:true},1).wait(42));

	// Layer 14
	this.instance_11 = new lib.shape117("synched",0);
	this.instance_11.setTransform(-578.55,-147.45);
	this.instance_11._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-2570.25,y:-185.9},22).to({_off:true},1).wait(42));

	// Layer 15
	this.instance_12 = new lib.shape117("synched",0);
	this.instance_12.setTransform(-509.55,-158.45);
	this.instance_12._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-2200.65,y:-244.8},22).to({_off:true},1).wait(42));

	// Layer 16
	this.instance_13 = new lib.shape117("synched",0);
	this.instance_13.setTransform(-440.55,-169.45);
	this.instance_13._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-1831.1,y:-303.7},22).to({_off:true},1).wait(42));

	// Layer 17
	this.instance_14 = new lib.shape117("synched",0);
	this.instance_14.setTransform(-372.55,-180.45);
	this.instance_14._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-1466.85,y:-362.65},22).to({_off:true},1).wait(42));

	// Layer 18
	this.instance_15 = new lib.shape117("synched",0);
	this.instance_15.setTransform(-304.55,-191.45);
	this.instance_15._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-1102.65,y:-421.55},22).to({_off:true},1).wait(42));

	// Layer 19
	this.instance_16 = new lib.shape116("synched",0);
	this.instance_16.setTransform(-231.1,-201.95);
	this.instance_16._off = true;

	this.instance_17 = new lib.shape137("synched",0);
	this.instance_17.setTransform(27.4,-74,2.1382,2.0124);
	this.instance_17._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-709.25,y:-477.8},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(180).to({_off:false},0).to({scaleX:6.6672,scaleY:6.2749,x:19.05,y:-39.55},15).to({scaleX:14.2155,scaleY:13.379,x:5,y:18},8).wait(1));

	// Layer 20
	this.instance_18 = new lib.shape116("synched",0);
	this.instance_18.setTransform(-161.6,-213.5);
	this.instance_18._off = true;

	this.instance_19 = new lib.shape136("synched",0);
	this.instance_19.setTransform(48.45,-137.1,2.1382,2.0124);
	this.instance_19._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-337,y:-539.65},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_19).wait(180).to({_off:false},0).to({scaleX:6.6672,scaleY:6.2749,x:84.7,y:-236.25},15).to({scaleX:14.2155,scaleY:13.379,x:145,y:-401.45},8).wait(1));

	// Layer 21
	this.instance_20 = new lib.shape116("synched",0);
	this.instance_20.setTransform(-90.1,-225.05);
	this.instance_20._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_20).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:45.95,y:-601.5},22).to({_off:true},1).wait(42));

	// Layer 22
	this.instance_21 = new lib.shape6("synched",0);
	this.instance_21.setTransform(-901.2,-285.1,2.9847,3.0006);
	this.instance_21._off = true;

	this.instance_22 = new lib.shape116("synched",0);
	this.instance_22.setTransform(-18.6,-236.6);
	this.instance_22._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_21).wait(111).to({_off:false},0).to({scaleX:9,scaleY:9,x:-2513.45,y:-763.8},3).to({_off:true},1).wait(89));
	this.timeline.addTween(cjs.Tween.get(this.instance_22).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:428.95,y:-663.35},22).to({_off:true},1).wait(42));

	// Layer 23
	this.instance_23 = new lib.shape96("synched",0);
	this.instance_23.setTransform(-0.55,-0.25,0.9949,1.0002);
	this.instance_23._off = true;

	this.instance_24 = new lib.shape116("synched",0);
	this.instance_24.setTransform(52.9,-248.15);
	this.instance_24._off = true;

	this.instance_25 = new lib.shape132("synched",0);
	this.instance_25.setTransform(-467.95,-222,2.1382,2.0124);
	this.instance_25._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_23).wait(111).to({_off:false},0).to({scaleX:3,scaleY:3,x:202.3,y:90.6},3).to({_off:true},1).wait(89));
	this.timeline.addTween(cjs.Tween.get(this.instance_24).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:811.9,y:-725.2},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_25).wait(180).to({_off:false},0).to({scaleX:6.6672,scaleY:6.2749,x:-1525.45,y:-501.05},15).to({scaleX:14.2155,scaleY:13.379,x:-3288.05,y:-966.05},8).wait(1));

	// Layer 25
	this.instance_26 = new lib.shape95("synched",0);

	this.instance_27 = new lib.shape116("synched",0);
	this.instance_27.setTransform(-304.55,-191.45);
	this.instance_27._off = true;

	this.instance_28 = new lib.shape132("synched",0);
	this.instance_28.setTransform(-125.8,-209.95,2.1382,2.0124);
	this.instance_28._off = true;
	this.instance_28.filters = [new cjs.ColorFilter(1, 1, 1, 1, -7, -8, -15, 0)];
	this.instance_28.cache(156,51,11,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_26).to({scaleX:2.9644,scaleY:3.0132,x:-6.6,y:316.4},111).to({_off:true},1).wait(92));
	this.timeline.addTween(cjs.Tween.get(this.instance_27).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-1102.65,y:-421.55},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_28).wait(180).to({_off:false},0).to({scaleX:6.6672,scaleY:6.2749,x:-458.7,y:-463.4},15).to({scaleX:14.2155,scaleY:13.379,x:-1013.55,y:-885.75},8).wait(1));

	// Layer 26
	this.instance_29 = new lib.shape115("synched",0);
	this.instance_29.setTransform(-235.55,-201.45);
	this.instance_29._off = true;

	this.instance_30 = new lib.shape134("synched",0);
	this.instance_30.setTransform(48.45,-137.1,2.1382,2.0124);
	this.instance_30._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_29).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-733.1,y:-475.1},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_30).wait(180).to({_off:false},0).to({scaleX:6.6672,scaleY:6.2749,x:84.7,y:-236.25},15).to({scaleX:14.2155,scaleY:13.379,x:145,y:-401.45},8).wait(1));

	// Layer 27
	this.instance_31 = new lib.shape115("synched",0);
	this.instance_31.setTransform(-165.55,-212.45);
	this.instance_31._off = true;

	this.instance_32 = new lib.shape133("synched",0);
	this.instance_32.setTransform(-785.45,-319.65,2.1382,2.0124);
	this.instance_32._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_31).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-358.15,y:-534},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_32).wait(180).to({_off:false},0).to({scaleX:6.6672,scaleY:6.2749,x:-2515.5,y:-805.4},15).to({scaleX:14.2155,scaleY:13.379,x:-5399.05,y:-1614.9},8).wait(1));

	// Layer 28
	this.instance_33 = new lib.shape115("synched",0);
	this.instance_33.setTransform(-95.55,-223.45);
	this.instance_33._off = true;

	this.instance_34 = new lib.shape133("synched",0);
	this.instance_34.setTransform(-427.3,-326.65,2.1382,2.0124);
	this.instance_34._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_33).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:16.8,y:-592.95},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_34).wait(180).to({_off:false},0).to({scaleX:6.6672,scaleY:6.2749,x:-1398.75,y:-827.35},15).to({scaleX:14.2155,scaleY:13.379,x:-3017.95,y:-1661.75},8).wait(1));

	// Layer 29
	this.instance_35 = new lib.shape115("synched",0);
	this.instance_35.setTransform(-25.55,-234.45);
	this.instance_35._off = true;

	this.instance_36 = new lib.shape133("synched",0);
	this.instance_36.setTransform(-438,-361.9,2.1382,2.0124);
	this.instance_36._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_35).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:391.7,y:-651.85},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_36).wait(180).to({_off:false},0).to({scaleX:6.6672,scaleY:6.2749,x:-1432.1,y:-937.15},15).to({scaleX:14.2155,scaleY:13.379,x:-3089,y:-1895.9},8).wait(1));

	// Layer 30
	this.instance_37 = new lib.shape115("synched",0);
	this.instance_37.setTransform(44.45,-245.45);
	this.instance_37._off = true;

	this.instance_38 = new lib.shape132("synched",0);
	this.instance_38.setTransform(-148.25,-301.5,2.1382,2.0124);
	this.instance_38._off = true;
	this.instance_38.filters = [new cjs.ColorFilter(1, 1, 1, 1, -7, -8, -15, 0)];
	this.instance_38.cache(156,51,11,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_37).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:766.65,y:-710.75},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_38).wait(180).to({_off:false},0).to({scaleX:6.6672,scaleY:6.2749,x:-528.7,y:-748.9},15).to({scaleX:14.2155,scaleY:13.379,x:-1162.8,y:-1494.5},8).wait(1));

	// Layer 31
	this.instance_39 = new lib.shape115("synched",0);
	this.instance_39.setTransform(-304.55,-191.45);
	this.instance_39._off = true;

	this.instance_40 = new lib.shape132("synched",0);
	this.instance_40.setTransform(-284.05,-380,2.1382,2.0124);
	this.instance_40._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_39).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-1102.65,y:-421.55},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_40).wait(180).to({_off:false},0).to({scaleX:6.6672,scaleY:6.2749,x:-952.05,y:-993.65},15).to({scaleX:14.2155,scaleY:13.379,x:-2065.5,y:-2016.3},8).wait(1));

	// Layer 32
	this.instance_41 = new lib.shape114("synched",0);
	this.instance_41.setTransform(-270.65,-214.2);
	this.instance_41._off = true;
	this.instance_41.filters = [new cjs.ColorFilter(1, 1, 1, 1, 15, 7, 10, 0)];
	this.instance_41.cache(19,370,74,53);

	this.instance_42 = new lib.shape132("synched",0);
	this.instance_42.setTransform(-438,-361.9,2.1382,2.0124);
	this.instance_42._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_41).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-921.1,y:-543.4},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_42).wait(180).to({_off:false},0).to({scaleX:6.6672,scaleY:6.2749,x:-1432.1,y:-937.15},15).to({scaleX:14.2155,scaleY:13.379,x:-3089,y:-1895.9},8).wait(1));

	// Layer 33
	this.instance_43 = new lib.shape114("synched",0);
	this.instance_43.setTransform(-204.15,-224.65);
	this.instance_43._off = true;
	this.instance_43.filters = [new cjs.ColorFilter(1, 1, 1, 1, 15, 7, 10, 0)];
	this.instance_43.cache(19,370,74,53);

	this.instance_44 = new lib.shape131("synched",0);
	this.instance_44.setTransform(-438,-361.9,2.1382,2.0124);
	this.instance_44._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_43).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-564.9,y:-599.35},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_44).wait(180).to({_off:false},0).to({scaleX:6.6672,scaleY:6.2749,x:-1432.1,y:-937.15},15).to({scaleX:14.2155,scaleY:13.379,x:-3089,y:-1895.9},8).wait(1));

	// Layer 34
	this.instance_45 = new lib.shape114("synched",0);
	this.instance_45.setTransform(-137.65,-235.1);
	this.instance_45._off = true;
	this.instance_45.filters = [new cjs.ColorFilter(1, 1, 1, 1, 15, 7, 10, 0)];
	this.instance_45.cache(19,370,74,53);

	this.timeline.addTween(cjs.Tween.get(this.instance_45).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-208.7,y:-655.3},22).to({_off:true},1).wait(42));

	// Layer 35
	this.instance_46 = new lib.shape114("synched",0);
	this.instance_46.setTransform(-71.15,-245.55);
	this.instance_46._off = true;
	this.instance_46.filters = [new cjs.ColorFilter(1, 1, 1, 1, 15, 7, 10, 0)];
	this.instance_46.cache(19,370,74,53);

	this.instance_47 = new lib.shape129("synched",0);
	this.instance_47.setTransform(-69.15,-132.45,0.8292,0.778,-0.0697);
	this.instance_47._off = true;
	this.instance_47.filters = [new cjs.ColorFilter(1, 1, 1, 1, 8, 5, 13, 0)];
	this.instance_47.cache(240,167,22,19);

	this.timeline.addTween(cjs.Tween.get(this.instance_46).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:147.45,y:-711.3},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_47).wait(180).to({_off:false},0).to({scaleX:2.5854,scaleY:2.426,rotation:-0.0696,x:-282,y:-221.8},15).to({scaleX:5.5126,scaleY:5.1725,x:-636.85,y:-370.7},8).wait(1));

	// Layer 36
	this.instance_48 = new lib.shape114("synched",0);
	this.instance_48.setTransform(-4.65,-256);
	this.instance_48._off = true;
	this.instance_48.filters = [new cjs.ColorFilter(1, 1, 1, 1, 15, 7, 10, 0)];
	this.instance_48.cache(19,370,74,53);

	this.instance_49 = new lib.shape129("synched",0);
	this.instance_49.setTransform(-30.25,-148.85,0.8292,0.778,-0.0697);
	this.instance_49._off = true;
	this.instance_49.filters = [new cjs.ColorFilter(1, 1, 1, 1, 8, 5, 13, 0)];
	this.instance_49.cache(240,167,22,19);

	this.timeline.addTween(cjs.Tween.get(this.instance_48).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:503.65,y:-767.25},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_49).wait(180).to({_off:false},0).to({scaleX:2.5854,scaleY:2.426,rotation:-0.0696,x:-160.65,y:-272.95},15).to({scaleX:5.5126,scaleY:5.1725,x:-378.15,y:-479.7},8).wait(1));

	// Layer 37
	this.instance_50 = new lib.shape114("synched",0);
	this.instance_50.setTransform(61.85,-266.45);
	this.instance_50._off = true;
	this.instance_50.filters = [new cjs.ColorFilter(1, 1, 1, 1, 15, 7, 10, 0)];
	this.instance_50.cache(19,370,74,53);

	this.instance_51 = new lib.shape129("synched",0);
	this.instance_51.setTransform(-185.7,-139.1,0.8292,0.778,-0.0697);
	this.instance_51._off = true;
	this.instance_51.filters = [new cjs.ColorFilter(1, 1, 1, 1, 8, 5, 13, 0)];
	this.instance_51.cache(240,167,22,19);

	this.timeline.addTween(cjs.Tween.get(this.instance_50).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:859.85,y:-823.2},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_51).wait(180).to({_off:false},0).to({scaleX:2.5854,scaleY:2.426,rotation:-0.0696,x:-645.35,y:-242.5},15).to({scaleX:5.5126,scaleY:5.1725,x:-1411.6,y:-414.85},8).wait(1));

	// Layer 38
	this.instance_52 = new lib.shape114("synched",0);
	this.instance_52.setTransform(-336.15,-204.7);
	this.instance_52._off = true;
	this.instance_52.filters = [new cjs.ColorFilter(1, 1, 1, 1, 15, 7, 10, 0)];
	this.instance_52.cache(19,370,74,53);

	this.instance_53 = new lib.shape129("synched",0);
	this.instance_53.setTransform(-330.65,-230.8,0.8292,0.778,-0.0697);
	this.instance_53._off = true;
	this.instance_53.filters = [new cjs.ColorFilter(1, 1, 1, 1, 8, 5, 13, 0)];
	this.instance_53.cache(240,167,22,19);

	this.timeline.addTween(cjs.Tween.get(this.instance_52).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-1271.9,y:-492.5},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_53).wait(180).to({_off:false},0).to({scaleX:2.5854,scaleY:2.426,rotation:-0.0696,x:-1097.4,y:-528.35},15).to({scaleX:5.5126,scaleY:5.1725,x:-2375.4,y:-1024.25},8).wait(1));

	// Layer 39
	this.instance_54 = new lib.shape114("synched",0);
	this.instance_54.setTransform(-239.05,-200.9);
	this.instance_54._off = true;

	this.instance_55 = new lib.button140();
	this.instance_55.setTransform(202.9,185);
	new cjs.ButtonHelper(this.instance_55, 0, 1, 2, false, new lib.button140(), 3);

	this.instance_56 = new lib.shape130("synched",0);
	this.instance_56.setTransform(-438,-361.9,2.1382,2.0124);
	this.instance_56._off = true;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_54}]},133).to({state:[{t:this.instance_54}]},6).to({state:[{t:this.instance_54}]},22).to({state:[{t:this.instance_55}]},1).to({state:[]},1).to({state:[{t:this.instance_56}]},17).to({state:[{t:this.instance_56}]},15).to({state:[{t:this.instance_56}]},8).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_54).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-751.8,y:-472.15},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_56).wait(180).to({_off:false},0).to({scaleX:6.6672,scaleY:6.2749,x:-1432.1,y:-937.15},15).to({scaleX:14.2155,scaleY:13.379,x:-3089,y:-1895.9},8).wait(1));

	// Layer 40
	this.instance_57 = new lib.shape114("synched",0);
	this.instance_57.setTransform(-172.55,-211.35);
	this.instance_57._off = true;

	this.instance_58 = new lib.shape129("synched",0);
	this.instance_58.setTransform(-308.55,-484.65,1.1829,1.1133);
	this.instance_58._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_57).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-395.65,y:-528.1},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_58).wait(180).to({_off:false},0).to({scaleX:3.6882,scaleY:3.4712,x:-1028.4,y:-1319.95},15).to({scaleX:7.8639,scaleY:7.4012,x:-2228.25,y:-2712},8).wait(1));

	// Layer 41
	this.instance_59 = new lib.shape114("synched",0);
	this.instance_59.setTransform(-106.05,-221.8);
	this.instance_59._off = true;

	this.instance_60 = new lib.shape129("synched",0);
	this.instance_60.setTransform(-438,-361.9,2.1382,2.0124);
	this.instance_60._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_59).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-39.45,y:-584.1},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_60).wait(180).to({_off:false},0).to({scaleX:6.6672,scaleY:6.2749,x:-1432.1,y:-937.15},15).to({scaleX:14.2155,scaleY:13.379,x:-3089,y:-1895.9},8).wait(1));

	// Layer 42
	this.instance_61 = new lib.shape114("synched",0);
	this.instance_61.setTransform(-39.55,-232.25);
	this.instance_61._off = true;

	this.instance_62 = new lib.shape128("synched",0);
	this.instance_62.setTransform(48.45,-137.1,2.1382,2.0124);
	this.instance_62._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_61).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:316.75,y:-640.05},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_62).wait(180).to({_off:false},0).to({scaleX:6.6672,scaleY:6.2749,x:84.7,y:-236.25},15).to({scaleX:14.2155,scaleY:13.379,x:145,y:-401.45},8).wait(1));

	// Layer 43
	this.instance_63 = new lib.shape114("synched",0);
	this.instance_63.setTransform(26.95,-242.7);
	this.instance_63._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_63).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:672.9,y:-696},22).to({_off:true},1).wait(42));

	// Layer 44
	this.instance_64 = new lib.shape114("synched",0);
	this.instance_64.setTransform(-304.55,-191.45);
	this.instance_64._off = true;

	this.instance_65 = new lib.button139();
	this.instance_65.setTransform(281,185);
	new cjs.ButtonHelper(this.instance_65, 0, 1, 2, false, new lib.button139(), 3);

	this.instance_66 = new lib.shape127("synched",0);
	this.instance_66.setTransform(-438,-361.9,2.1382,2.0124);
	this.instance_66._off = true;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_64}]},133).to({state:[{t:this.instance_64}]},6).to({state:[{t:this.instance_64}]},22).to({state:[{t:this.instance_65}]},1).to({state:[]},1).to({state:[{t:this.instance_66}]},17).to({state:[{t:this.instance_66}]},15).to({state:[{t:this.instance_66}]},8).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_64).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-1102.65,y:-421.55},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_66).wait(180).to({_off:false},0).to({scaleX:6.6672,scaleY:6.2749,x:-1432.1,y:-937.15},15).to({scaleX:14.2155,scaleY:13.379,x:-3089,y:-1895.9},8).wait(1));

	// Layer 45
	this.instance_67 = new lib.shape113("synched",0);
	this.instance_67.setTransform(-618.4,-141.85);
	this.instance_67._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_67).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-2783.65,y:-155.9},22).to({_off:true},1).wait(42));

	// Layer 46
	this.instance_68 = new lib.shape113("synched",0);
	this.instance_68.setTransform(-555.2,-151.75);
	this.instance_68._off = true;

	this.instance_69 = new lib.sprite11();
	this.instance_69.setTransform(228.5,184.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_68}]},133).to({state:[{t:this.instance_68}]},6).to({state:[{t:this.instance_68}]},22).to({state:[{t:this.instance_69}]},1).to({state:[]},1).wait(41));
	this.timeline.addTween(cjs.Tween.get(this.instance_68).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-2445.15,y:-208.95},22).to({_off:true},1).wait(42));

	// Layer 47
	this.instance_70 = new lib.shape113("synched",0);
	this.instance_70.setTransform(-492.05,-161.7);
	this.instance_70._off = true;

	this.instance_71 = new lib.text138();
	this.instance_71.setTransform(79.05,-168.45);

	this.instance_72 = new lib.shape126("synched",0);
	this.instance_72.setTransform(48.45,-137.1,2.1382,2.0124);
	this.instance_72._off = true;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_70}]},133).to({state:[{t:this.instance_70}]},6).to({state:[{t:this.instance_70}]},22).to({state:[{t:this.instance_71}]},1).to({state:[]},1).to({state:[{t:this.instance_72}]},17).to({state:[{t:this.instance_72}]},15).to({state:[{t:this.instance_72}]},8).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_70).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-2106.9,y:-262.2},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_72).wait(180).to({_off:false},0).to({scaleX:6.6672,scaleY:6.2749,x:84.7,y:-236.25},15).to({scaleX:14.2155,scaleY:13.379,x:145,y:-401.45},8).wait(1));

	// Layer 48
	this.instance_73 = new lib.shape113("synched",0);
	this.instance_73.setTransform(-428.85,-171.6);
	this.instance_73._off = true;

	this.instance_74 = new lib.shape137("synched",0);
	this.instance_74.setTransform(8.6,3.15,1.0683,1.0683);
	this.instance_74._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_73).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-1768.4,y:-315.25},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_74).wait(162).to({_off:false},0).to({scaleX:2.1367,scaleY:2.0212,x:27.35,y:-74.5},20).to({_off:true},1).wait(21));

	// Layer 49
	this.instance_75 = new lib.shape113("synched",0);
	this.instance_75.setTransform(-365.7,-181.55);
	this.instance_75._off = true;

	this.instance_76 = new lib.shape136("synched",0);
	this.instance_76.setTransform(19.1,-30.35,1.0683,1.0683);
	this.instance_76._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_75).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-1430.15,y:-368.5},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_76).wait(162).to({_off:false},0).to({scaleX:2.1367,scaleY:2.0212,x:48.4,y:-137.85},20).to({_off:true},1).wait(21));

	// Layer 50
	this.instance_77 = new lib.shape113("synched",0);
	this.instance_77.setTransform(-304.55,-191.45);
	this.instance_77._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_77).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-1102.65,y:-421.55},22).to({_off:true},1).wait(42));

	// Layer 51
	this.instance_78 = new lib.shape112("synched",0);
	this.instance_78.setTransform(-424.55,-172.6);
	this.instance_78._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_78).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-1745.4,y:-320.6},22).to({_off:true},1).wait(42));

	// Layer 52
	this.instance_79 = new lib.shape112("synched",0);
	this.instance_79.setTransform(-364.55,-182.05);
	this.instance_79._off = true;

	this.instance_80 = new lib.shape132("synched",0);
	this.instance_80.setTransform(-238.9,-75.45,1.0683,1.0683);
	this.instance_80._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_79).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-1424,y:-371.2},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_80).wait(162).to({_off:false},0).to({scaleX:2.1367,scaleY:2.0212,x:-467.6,y:-223.15},20).to({_off:true},1).wait(21));

	// Layer 53
	this.instance_81 = new lib.shape112("synched",0);
	this.instance_81.setTransform(-304.55,-191.45);
	this.instance_81._off = true;

	this.instance_82 = new lib.shape135("synched",0);
	this.instance_82.setTransform(-223.95,-149.7,1.0683,1.0683);
	this.instance_82._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_81).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-1102.65,y:-421.55},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_82).wait(162).to({_off:false},0).to({scaleX:2.1367,scaleY:2.0212,x:-437.7,y:-363.6},20).to({_off:true},1).wait(21));

	// Layer 54
	this.instance_83 = new lib.shape111("synched",0);
	this.instance_83.setTransform(-25.3,4.5);
	this.instance_83._off = true;

	this.instance_84 = new lib.shape132("synched",0);
	this.instance_84.setTransform(-67.95,-69,1.0683,1.0683);
	this.instance_84._off = true;
	this.instance_84.filters = [new cjs.ColorFilter(1, 1, 1, 1, -7, -8, -15, 0)];
	this.instance_84.cache(156,51,11,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_83).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:393.05,y:627.9},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_84).wait(162).to({_off:false},0).to({scaleX:2.1367,scaleY:2.0212,x:-125.75,y:-211},20).to({_off:true},1).wait(21));

	// Layer 55
	this.instance_85 = new lib.shape134("synched",0);
	this.instance_85.setTransform(19.1,-30.35,1.0683,1.0683);
	this.instance_85._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_85).wait(162).to({_off:false},0).to({scaleX:2.1367,scaleY:2.0212,x:48.4,y:-137.85},20).to({_off:true},1).wait(21));

	// Layer 56
	this.instance_86 = new lib.shape133("synched",0);
	this.instance_86.setTransform(-397.55,-127.25,1.0683,1.0683);
	this.instance_86._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_86).wait(162).to({_off:false},0).to({scaleX:2.1367,scaleY:2.0212,x:-784.95,y:-321.2},20).to({_off:true},1).wait(21));

	// Layer 57
	this.instance_87 = new lib.shape133("synched",0);
	this.instance_87.setTransform(-218.6,-131,1.0683,1.0683);
	this.instance_87._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_87).wait(162).to({_off:false},0).to({scaleX:2.1367,scaleY:2.0212,x:-427.05,y:-328.25},20).to({_off:true},1).wait(21));

	// Layer 59
	this.instance_88 = new lib.shape133("synched",0);
	this.instance_88.setTransform(-223.95,-149.7,1.0683,1.0683);
	this.instance_88._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_88).wait(162).to({_off:false},0).to({scaleX:2.1367,scaleY:2.0212,x:-437.7,y:-363.6},20).to({_off:true},1).wait(21));

	// Layer 60
	this.instance_89 = new lib.shape132("synched",0);
	this.instance_89.setTransform(-79.2,-117.65,1.0683,1.0683);
	this.instance_89._off = true;
	this.instance_89.filters = [new cjs.ColorFilter(1, 1, 1, 1, -7, -8, -15, 0)];
	this.instance_89.cache(156,51,11,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_89).wait(162).to({_off:false},0).to({scaleX:2.1367,scaleY:2.0212,x:-148.2,y:-303},20).to({_off:true},1).wait(21));

	// Layer 62
	this.instance_90 = new lib.shape132("synched",0);
	this.instance_90.setTransform(-147,-159.3,1.0683,1.0683);
	this.instance_90._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_90).wait(162).to({_off:false},0).to({scaleX:2.1367,scaleY:2.0212,x:-283.85,y:-381.8},20).to({_off:true},1).wait(21));

	// Layer 64
	this.instance_91 = new lib.shape132("synched",0);
	this.instance_91.setTransform(-223.95,-149.7,1.0683,1.0683);
	this.instance_91._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_91).wait(162).to({_off:false},0).to({scaleX:2.1367,scaleY:2.0212,x:-437.7,y:-363.6},20).to({_off:true},1).wait(21));

	// Layer 65
	this.instance_92 = new lib.shape131("synched",0);
	this.instance_92.setTransform(-223.95,-149.7,1.0683,1.0683);
	this.instance_92._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_92).wait(162).to({_off:false},0).to({scaleX:2.1367,scaleY:2.0212,x:-437.7,y:-363.6},20).to({_off:true},1).wait(21));

	// Layer 66
	this.instance_93 = new lib.shape109("synched",0);
	this.instance_93.setTransform(-96.55,-202.45);
	this.instance_93._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_93).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:11.45,y:-480.45},22).to({_off:true},1).wait(42));

	// Layer 67
	this.instance_94 = new lib.shape110("synched",0);
	this.instance_94.setTransform(-73.55,-153.45);
	this.instance_94._off = true;

	this.instance_95 = new lib.shape129("synched",0);
	this.instance_95.setTransform(-39.65,-27.9,0.4143,0.413,-0.0656);
	this.instance_95._off = true;
	this.instance_95.filters = [new cjs.ColorFilter(1, 1, 1, 1, 8, 5, 13, 0)];
	this.instance_95.cache(240,167,22,19);

	this.timeline.addTween(cjs.Tween.get(this.instance_94).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:134.6,y:-218.05},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_95).wait(162).to({_off:false},0).to({scaleX:0.8286,scaleY:0.7814,rotation:-0.0694,x:-69.1,y:-133.2},20).to({_off:true},1).wait(21));

	// Layer 68
	this.instance_96 = new lib.shape110("synched",0);
	this.instance_96.setTransform(-263.55,-133.45);
	this.instance_96._off = true;

	this.instance_97 = new lib.shape129("synched",0);
	this.instance_97.setTransform(-20.2,-36.6,0.4143,0.413,-0.0656);
	this.instance_97._off = true;
	this.instance_97.filters = [new cjs.ColorFilter(1, 1, 1, 1, 8, 5, 13, 0)];
	this.instance_97.cache(240,167,22,19);

	this.timeline.addTween(cjs.Tween.get(this.instance_96).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-883.05,y:-110.9},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_97).wait(162).to({_off:false},0).to({scaleX:0.8286,scaleY:0.7814,rotation:-0.0694,x:-30.25,y:-149.65},20).to({_off:true},1).wait(21));

	// Layer 69
	this.instance_98 = new lib.shape110("synched",0);
	this.instance_98.setTransform(-304.55,-191.45);
	this.instance_98._off = true;

	this.instance_99 = new lib.shape129("synched",0);
	this.instance_99.setTransform(-97.9,-31.4,0.4143,0.413,-0.0656);
	this.instance_99._off = true;
	this.instance_99.filters = [new cjs.ColorFilter(1, 1, 1, 1, 8, 5, 13, 0)];
	this.instance_99.cache(240,167,22,19);

	this.timeline.addTween(cjs.Tween.get(this.instance_98).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-1102.65,y:-421.55},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_99).wait(162).to({_off:false},0).to({scaleX:0.8286,scaleY:0.7814,rotation:-0.0694,x:-185.55,y:-139.85},20).to({_off:true},1).wait(21));

	// Layer 70
	this.instance_100 = new lib.shape109("synched",0);
	this.instance_100.setTransform(-304.55,-191.45);
	this.instance_100._off = true;

	this.instance_101 = new lib.shape129("synched",0);
	this.instance_101.setTransform(-170.3,-80.1,0.4143,0.413,-0.0656);
	this.instance_101._off = true;
	this.instance_101.filters = [new cjs.ColorFilter(1, 1, 1, 1, 8, 5, 13, 0)];
	this.instance_101.cache(240,167,22,19);

	this.timeline.addTween(cjs.Tween.get(this.instance_100).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-1102.65,y:-421.55},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_101).wait(162).to({_off:false},0).to({scaleX:0.8286,scaleY:0.7814,rotation:-0.0694,x:-330.45,y:-231.95},20).to({_off:true},1).wait(21));

	// Layer 71
	this.instance_102 = new lib.shape108("synched",0);
	this.instance_102.setTransform(-25.3,4.5);
	this.instance_102._off = true;

	this.instance_103 = new lib.shape130("synched",0);
	this.instance_103.setTransform(-223.95,-149.7,1.0683,1.0683);
	this.instance_103._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_102).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:393.05,y:627.9},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_103).wait(162).to({_off:false},0).to({scaleX:2.1367,scaleY:2.0212,x:-437.7,y:-363.6},20).to({_off:true},1).wait(21));

	// Layer 72
	this.instance_104 = new lib.shape107("synched",0);
	this.instance_104.setTransform(-172.55,-249.45);
	this.instance_104._off = true;

	this.instance_105 = new lib.shape129("synched",0);
	this.instance_105.setTransform(-159.25,-214.85,0.591,0.591);
	this.instance_105._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_104).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-395.65,y:-732.2},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_105).wait(162).to({_off:false},0).to({scaleX:1.182,scaleY:1.1181,x:-308.35,y:-486.9},20).to({_off:true},1).wait(21));

	// Layer 73
	this.instance_106 = new lib.shape107("synched",0);
	this.instance_106.setTransform(-304.55,-191.45);
	this.instance_106._off = true;

	this.instance_107 = new lib.shape129("synched",0);
	this.instance_107.setTransform(-223.95,-149.7,1.0683,1.0683);
	this.instance_107._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_106).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-1102.65,y:-421.55},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_107).wait(162).to({_off:false},0).to({scaleX:2.1367,scaleY:2.0212,x:-437.7,y:-363.6},20).to({_off:true},1).wait(21));

	// Layer 74
	this.instance_108 = new lib.shape106("synched",0);
	this.instance_108.setTransform(-25.3,4.5);
	this.instance_108._off = true;

	this.instance_109 = new lib.shape128("synched",0);
	this.instance_109.setTransform(19.1,-30.35,1.0683,1.0683);
	this.instance_109._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_108).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:393.05,y:627.9},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_109).wait(162).to({_off:false},0).to({scaleX:2.1367,scaleY:2.0212,x:48.4,y:-137.85},20).to({_off:true},1).wait(21));

	// Layer 76
	this.instance_110 = new lib.shape6("synched",0);
	this.instance_110.setTransform(-300,-200);

	this.instance_111 = new lib.shape105("synched",0);
	this.instance_111.setTransform(-95.1,-118.4);
	this.instance_111._off = true;

	this.instance_112 = new lib.shape127("synched",0);
	this.instance_112.setTransform(-223.95,-149.7,1.0683,1.0683);
	this.instance_112._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_110).to({scaleX:2.9644,scaleY:3.0132,x:-895.95,y:-286.25},111).to({_off:true},1).wait(92));
	this.timeline.addTween(cjs.Tween.get(this.instance_111).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:19.2,y:-30.3},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_112).wait(162).to({_off:false},0).to({scaleX:2.1367,scaleY:2.0212,x:-437.7,y:-363.6},20).to({_off:true},1).wait(21));

	// Layer 77
	this.instance_113 = new lib.shape94("synched",0);

	this.instance_114 = new lib.shape103("synched",0);
	this.instance_114.setTransform(-192.55,-221.45);
	this.instance_114._off = true;

	this.instance_115 = new lib.shape132("synched",0);
	this.instance_115.setTransform(-1013.55,-836.25,14.2155,13.379);
	this.instance_115.filters = [new cjs.ColorFilter(1, 1, 1, 1, -7, -8, -15, 0)];
	this.instance_115.cache(156,51,11,11);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_113}]}).to({state:[{t:this.instance_113}]},111).to({state:[]},1).to({state:[{t:this.instance_114}]},21).to({state:[{t:this.instance_114}]},6).to({state:[{t:this.instance_114}]},22).to({state:[]},1).to({state:[{t:this.instance_115}]},36).wait(6));
	this.timeline.addTween(cjs.Tween.get(this.instance_113).to({scaleX:2.9644,scaleY:3.0132,x:-6.6,y:316.4},111).to({_off:true},1).wait(92));
	this.timeline.addTween(cjs.Tween.get(this.instance_114).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-502.75,y:-582.2},22).to({_off:true},1).wait(42));

	// Layer 78
	this.instance_116 = new lib.shape104("synched",0);
	this.instance_116.setTransform(-25.3,4.5);
	this.instance_116._off = true;

	this.instance_117 = new lib.shape142("synched",0);
	this.instance_117.setTransform(-300,-200);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_116}]},133).to({state:[{t:this.instance_116}]},6).to({state:[{t:this.instance_116}]},22).to({state:[]},1).to({state:[{t:this.instance_117}]},36).wait(6));
	this.timeline.addTween(cjs.Tween.get(this.instance_116).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:393.05,y:627.9},22).to({_off:true},1).wait(42));

	// Layer 79
	this.instance_118 = new lib.shape103("synched",0);
	this.instance_118.setTransform(-304.55,-191.45);
	this.instance_118._off = true;

	this.instance_119 = new lib.shape126("synched",0);
	this.instance_119.setTransform(19.1,-30.35,1.0683,1.0683);
	this.instance_119._off = true;

	this.instance_120 = new lib.shape133("synched",0);
	this.instance_120.setTransform(-3017.95,-1612.25,14.2155,13.379);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_118}]},133).to({state:[{t:this.instance_118}]},6).to({state:[{t:this.instance_118}]},22).to({state:[{t:this.instance_119}]},1).to({state:[{t:this.instance_119}]},20).to({state:[]},1).to({state:[{t:this.instance_120}]},15).wait(6));
	this.timeline.addTween(cjs.Tween.get(this.instance_118).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:-1102.65,y:-421.55},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_119).wait(162).to({_off:false},0).to({scaleX:2.1367,scaleY:2.0212,x:48.4,y:-137.85},20).to({_off:true},1).wait(21));

	// Layer 80
	this.instance_121 = new lib.shape102("synched",0);
	this.instance_121.setTransform(-25.3,4.5);
	this.instance_121._off = true;

	this.instance_122 = new lib.shape125("synched",0);
	this.instance_122.setTransform(393.05,627.9,5.3561,5.3557);
	this.instance_122._off = true;

	this.instance_123 = new lib.shape133("synched",0);
	this.instance_123.setTransform(-3089,-1846.4,14.2155,13.379);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_121}]},133).to({state:[{t:this.instance_121}]},6).to({state:[{t:this.instance_121}]},22).to({state:[{t:this.instance_122}]},1).to({state:[{t:this.instance_122}]},20).to({state:[]},1).to({state:[{t:this.instance_123}]},15).wait(6));
	this.timeline.addTween(cjs.Tween.get(this.instance_121).wait(133).to({_off:false},0).to({startPosition:0},6).to({scaleX:5.3561,scaleY:5.3557,x:393.05,y:627.9},22).to({_off:true},1).wait(42));
	this.timeline.addTween(cjs.Tween.get(this.instance_122).wait(162).to({_off:false},0).to({scaleX:10.713,scaleY:10.133,x:796.35,y:1107.55},20).to({_off:true},1).wait(21));

	// Layer 81
	this.instance_124 = new lib.shape132("synched",0);
	this.instance_124.setTransform(-1162.8,-1445,14.2155,13.379);
	this.instance_124._off = true;
	this.instance_124.filters = [new cjs.ColorFilter(1, 1, 1, 1, -7, -8, -15, 0)];
	this.instance_124.cache(156,51,11,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_124).wait(198).to({_off:false},0).wait(6));

	// Layer 82
	this.instance_125 = new lib.shape4("synched",0);
	this.instance_125.setTransform(-300,-200);

	this.instance_126 = new lib.shape103("synched",0);
	this.instance_126.setTransform(-1102.65,-421.55,5.3561,5.3557);
	this.instance_126._off = true;

	this.instance_127 = new lib.shape132("synched",0);
	this.instance_127.setTransform(-2065.5,-1966.8,14.2155,13.379);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_125}]}).to({state:[{t:this.instance_125}]},111).to({state:[]},1).to({state:[{t:this.instance_126}]},50).to({state:[{t:this.instance_126}]},20).to({state:[]},1).to({state:[{t:this.instance_127}]},15).wait(6));
	this.timeline.addTween(cjs.Tween.get(this.instance_125).to({scaleX:2.9644,scaleY:3.0132,x:-895.95,y:-286.25},111).to({_off:true},1).wait(92));
	this.timeline.addTween(cjs.Tween.get(this.instance_126).wait(162).to({_off:false},0).to({scaleX:10.713,scaleY:10.133,x:-2195.25,y:-878},20).to({_off:true},1).wait(21));

	// Layer 83
	this.instance_128 = new lib.shape3("synched",0);

	this.instance_129 = new lib.shape124("synched",0);
	this.instance_129.setTransform(393.05,627.9,5.3561,5.3557);
	this.instance_129._off = true;

	this.instance_130 = new lib.shape132("synched",0);
	this.instance_130.setTransform(-3089,-1846.4,14.2155,13.379);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_128}]}).to({state:[{t:this.instance_128}]},111).to({state:[]},1).to({state:[{t:this.instance_129}]},50).to({state:[{t:this.instance_129}]},20).to({state:[]},1).to({state:[{t:this.instance_130}]},15).wait(6));
	this.timeline.addTween(cjs.Tween.get(this.instance_128).to({scaleX:2.9644,scaleY:3.0132,x:-6.6,y:316.4},111).to({_off:true},1).wait(92));
	this.timeline.addTween(cjs.Tween.get(this.instance_129).wait(162).to({_off:false},0).to({scaleX:10.713,scaleY:10.133,x:796.35,y:1107.55},20).to({_off:true},1).wait(21));

	// Layer 84
	this.instance_131 = new lib.shape129("synched",0);
	this.instance_131.setTransform(-2228.25,-2662.5,7.8639,7.4012);
	this.instance_131._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_131).wait(198).to({_off:false},0).wait(6));

	// Layer 85
	this.instance_132 = new lib.shape141("synched",0);
	this.instance_132.setTransform(-300,-200);
	this.instance_132._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_132).wait(198).to({_off:false},0).wait(6));

	// Layer 86
	this.instance_133 = new lib.shape2("synched",0);
	this.instance_133.setTransform(-300,-200,1.5,1);

	this.timeline.addTween(cjs.Tween.get(this.instance_133).to({scaleX:4.4467,scaleY:3.0132,x:-895.95,y:-286.25},111).to({_off:true},1).wait(92));

	// Layer 87
	this.instance_134 = new lib.shape1("synched",0);
	this.instance_134.setTransform(0,127.5);

	this.instance_135 = new lib.shape2("synched",0);
	this.instance_135.setTransform(-894.65,-282.55,4.4375,2.9751);

	this.instance_136 = new lib.shape101("synched",0);
	this.instance_136.setTransform(-300,-200);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_134}]}).to({state:[{t:this.instance_134}]},111).to({state:[{t:this.instance_135}]},1).to({state:[{t:this.instance_136}]},21).to({state:[]},65).wait(6));
	this.timeline.addTween(cjs.Tween.get(this.instance_134).to({scaleX:2.9644,scaleY:3.0132,x:-6.6,y:700.6},111).to({_off:true},1).wait(92));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-2094,-1734.9,3825,3581.2);


(lib.sprite155 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 3
	this.instance = new lib.text154("synched",0);
	this.instance.setTransform(41.45,34.45);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer 1
	this.instance_1 = new lib.sprite147();
	this.instance_1.filters = [new cjs.ColorFilter(1, 1, 1, 1, 0, 0, 50, 0)];
	this.instance_1.cache(-2,-2,133,95);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.sprite155, new cjs.Rectangle(0,0,129.1,91.1), null);


(lib.sprite141 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.instance = new lib.sprite140();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:179.2105,guide:{path:[0.1,0.1,11.6,-11.1,24.9,-19.9,38.3,-28.7,52.9,-34.8,67.5,-40.8,83.2,-44,98.9,-47.1,115,-47.1,185.9,-46.7,226.4,-3,266.9,40.7,273.3,96.3,279.8,151.9,250.3,203.7,242.5,217.4,231.9,228.6,231.9,228.6,231.9,228.6]}},99).to({rotation:180.7895,guide:{path:[231.9,228.7,230.3,230.3,228.7,231.9]}},1).to({scaleX:0.9999,scaleY:0.9999,rotation:358.2353,guide:{path:[228.7,232,228.7,232,228.7,232,199.9,260.4,152,271.8,132.5,276.4,112.6,276.1,92.7,275.7,73.7,270.8,54.6,265.8,37,256.4,19.4,247,4.7,233.4,-20.1,210.5,-32.7,181,-45.3,151.5,-46.1,120.4,-47,89.2,-36.2,58.8,-25.4,28.4,-3.4,3.7]}},98).wait(1).to({scaleX:1,scaleY:1,rotation:360,x:0,y:0},0).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-3.5,-3.4,235.9,235.9);


(lib.butten_back_g_d4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 8
	this.instance = new lib.butten_back_g_d2("synched",0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer 2
	this.instance_1 = new lib.butten_back_g_d3();
	this.instance_1.setTransform(-1.15,-0.95);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Layer 1
	this.instance_2 = new lib.butten_back_g_d("synched",0);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.butten_back_g_d4, new cjs.Rectangle(-26,-25.8,52,51.7), null);


(lib.argadegadrgrggrg = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 7
	this.instance = new lib.sprite77("synched",0);
	this.instance.setTransform(170,48.7,0.9987,0.9987,59.527);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(790).to({_off:false},0).to({_off:true},394).wait(212));

	// Layer 6
	this.instance_1 = new lib.sprite71_1("synched",0);
	this.instance_1.setTransform(-70.1,101.25,0.628,0.628,0,159.3178,-20.6822);
	this.instance_1._off = true;
	this.instance_1.filters = [new cjs.ColorFilter(0, 0, 0, 1, 255, 0, 0, 0)];
	this.instance_1.cache(-34,-60,218,139);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(317).to({_off:false},0).to({_off:true},867).wait(212));

	// Layer 5
	this.instance_2 = new lib.sprite71("synched",0);
	this.instance_2.setTransform(361.8,71.5,0.9987,0.9987,-152.6684);
	this.instance_2._off = true;
	this.instance_2.filters = [new cjs.ColorFilter(0, 0, 0, 1, 0, 0, 233, 0)];
	this.instance_2.cache(-34,-60,218,139);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(301).to({_off:false},0).to({_off:true},883).wait(212));

	// sun
	this.instance_3 = new lib.sprite141();
	this.instance_3.setTransform(160.45,-206.35,1.125,1.125,0,0,0,114.5,114.5);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(251).to({_off:false},0).to({_off:true},933).wait(212));

	// Layer 14
	this.instance_4 = new lib.sprite155();
	this.instance_4.setTransform(-819.25,-522.1,3.375,3.375,0,0,0,64.5,45.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(15).to({scaleX:1.6875,scaleY:1.6875,x:-406.55,y:-462.65},23).wait(24).to({scaleX:0.8438,scaleY:0.8438,x:-406.6},6).to({_off:true},1116).wait(212));

	// co2
	this.instance_5 = new lib.sprite155();
	this.instance_5.setTransform(555.75,-522.1,3.375,3.375,0,0,0,64.5,45.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(6).to({scaleX:1.6875,scaleY:1.6875,x:145.3,y:64.4},22).wait(16).to({scaleX:0.8438,scaleY:0.8438,x:63.95,y:92.6},5).wait(87).to({regX:65.2,regY:41.5,scaleX:0.211,scaleY:0.211,x:125.75,y:55.5},45).wait(564).to({scaleX:1.0547,scaleY:1.0547,x:338.75,y:182.15,alpha:0.3711},45).to({_off:true},394).wait(212));

	// shape 158
	this.instance_6 = new lib.shape158("synched",0);
	this.instance_6.setTransform(145.25,10.3);
	this.instance_6.alpha = 0.7695;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(136).to({startPosition:0},0).to({scaleX:0.2499,scaleY:0.2499,x:92.85,y:33.75},45).to({_off:true},1003).wait(212));

	// Layer 4
	this.instance_7 = new lib.sprite60("synched",0);
	this.instance_7.setTransform(207.25,-5.1);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(180).to({_off:false},0).to({_off:true},1004).wait(212));

	// Layer 1
	this.instance_8 = new lib.plant45("synched",0);
	this.instance_8.setTransform(-131.25,40.6,3,2.8438);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).to({_off:true},1184).wait(212));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1036.9,-723.9,1810.5,1529.3);


(lib.vxxxnn = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// sun
	this.instance = new lib.sprite141();
	this.instance.setTransform(519.05,-481.45,2.25,2.25,0,0,0,114.5,114.5);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(752).to({_off:false},0).wait(147).to({_off:true},1).wait(237));

	// Layer 14
	this.instance_1 = new lib.sprite155();
	this.instance_1.setTransform(-819.25,-522.1,3.375,3.375,0,0,0,64.5,45.6);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(371).to({_off:false},0).to({x:-232,y:-1021.2},143).to({scaleX:1.6875,scaleY:1.6875,x:-406.55,y:-462.65},23).wait(24).to({scaleX:0.8438,scaleY:0.8438,x:-406.6},6).wait(332).to({_off:true},1).wait(237));

	// co2
	this.instance_2 = new lib.sprite155();
	this.instance_2.setTransform(555.75,-522.1,3.375,3.375,0,0,0,64.5,45.6);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(359).to({_off:false},0).to({x:155.95,y:-985.8},146).to({scaleX:1.6875,scaleY:1.6875,x:145.3,y:64.4},22).wait(16).to({scaleX:0.8438,scaleY:0.8438,x:63.95,y:92.6},5).wait(351).to({_off:true},1).wait(237));

	// shape 158
	this.instance_3 = new lib.shape158("synched",0);
	this.instance_3.setTransform(-423.1,438.65);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(66).to({_off:false},0).wait(100).to({x:-423.75,y:426.15},0).to({x:-223.65,y:369.85},21).wait(12).to({alpha:0},0).to({_off:true},1).wait(937));

	// shape 158
	this.instance_4 = new lib.shape158("synched",0);
	this.instance_4.setTransform(-310.55,521.8);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(66).to({_off:false},0).wait(106).to({startPosition:0},0).to({x:-223.65,y:369.85},21).wait(16).to({alpha:0},0).to({_off:true},2).wait(926));

	// shape 158
	this.instance_5 = new lib.shape158("synched",0);
	this.instance_5.setTransform(-207.35,665.65);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(66).to({_off:false},0).wait(115).to({startPosition:0},0).to({x:-223.65,y:369.85},20).wait(15).to({alpha:0},0).to({_off:true},1).wait(920));

	// shape 158
	this.instance_6 = new lib.shape158("synched",0);
	this.instance_6.setTransform(-126.05,546.85);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(66).to({_off:false},0).wait(127).to({startPosition:0},0).to({x:-223.65,y:369.85},22).wait(9).to({alpha:0},0).to({_off:true},2).wait(911));

	// shape 158
	this.instance_7 = new lib.shape158("synched",0);
	this.instance_7.setTransform(49.05,490.55);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(66).to({_off:false},0).wait(136).to({startPosition:0},0).to({x:-223.65,y:369.85},25).wait(27).to({startPosition:0},0).to({x:-198.65,y:69.7},42).wait(11).to({startPosition:0},0).to({x:-29.05,y:-11.15},18).to({x:145.25,y:10.3,alpha:0.7695},18).wait(556).to({startPosition:0},0).to({_off:true},1).wait(237));

	// Layer 1
	this.instance_8 = new lib.plant45("synched",0);
	this.instance_8.setTransform(-131.25,40.6,3,2.8438);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(66).to({startPosition:0},0).wait(833).to({startPosition:0},0).to({_off:true},1).wait(237));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1036.9,-1175.1,1813.6000000000001,1980.5);


(lib.stop_btn = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		playSound("sound145overtodown");
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(4));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(212,231,252,0)","rgba(201,226,252,0.8)"],[0.008,1],0.3,-1.5,0.3,1.8).s().p("AgQAGIAAgLIAhAAIAAALg");
	this.shape.setTransform(27.3922,29.9018,1.5913,1.5913);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["rgba(212,231,252,0)","rgba(201,226,252,0.8)"],[0.008,1],0,1.8,0,-1.5).s().p("AgQARIAAghIAhAAIAAAhg");
	this.shape_1.setTransform(27.3524,16.0972,1.5913,1.5913);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgcBbIAAi1IA5AAIAAC1g");
	this.shape_2.setTransform(27.275,22.05);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#3167CC").s().p("AghBkIgDgBIgCgDIAAi+QAAgBAAAAQAAgBAAAAQABgBAAAAQAAAAABAAQAAgBAAAAQABAAAAAAQABgBAAAAQABAAAAAAIBDAAQABAAAAAAQABAAAAABQAAAAABAAQAAAAAAABQABAAAAAAQAAAAABABQAAAAAAABQAAAAAAABIAAC+QAAAAAAABQAAAAAAAAQgBABAAAAQAAAAgBABQAAAAAAAAQgBAAAAAAQAAABgBAAQAAAAgBAAgAgcBbIA5AAIAAi1Ig5AAg");
	this.shape_3.setTransform(27.25,22.075);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.lf(["rgba(212,231,252,0)","rgba(201,226,252,0.8)"],[0.008,1],0.5,-1.5,0.5,1.8).s().p("AgQAGIAAgLIAhAAIAAALg");
	this.shape_4.setTransform(17.7651,29.9013,1.5912,1.5912);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.lf(["rgba(212,231,252,0)","rgba(201,226,252,0.8)"],[0.008,1],0.1,1.8,0.1,-1.5).s().p("AgQARIAAghIAhAAIAAAhg");
	this.shape_5.setTransform(17.7253,16.0976,1.5912,1.5912);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgRA5IAAhxIAjAAIAABxg");
	this.shape_6.setTransform(17.6056,22.0646,1.5913,1.5913);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#3167CC").s().p("AgVA/IgCgBIgBgCIAAh3IABgCIACgBIAqAAIACABIABACIAAB3IgBACIgCABgAgRA5IAjAAIAAhxIgjAAg");
	this.shape_7.setTransform(17.6056,22.0646,1.5913,1.5913);

	this.instance = new lib.butten_back_g_d4("synched",0);
	this.instance.setTransform(23.8,23.7,0.9163,0.9159);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{regY:0,scaleX:0.9163,scaleY:0.9159,y:23.7}},{t:this.shape_7,p:{scaleX:1.5913,scaleY:1.5913,x:17.6056,y:22.0646}},{t:this.shape_6,p:{scaleX:1.5913,scaleY:1.5913,x:17.6056,y:22.0646}},{t:this.shape_5,p:{scaleX:1.5912,scaleY:1.5912,x:17.7253,y:16.0976}},{t:this.shape_4,p:{scaleX:1.5912,scaleY:1.5912,x:17.7651,y:29.9013}},{t:this.shape_3,p:{scaleX:1,scaleY:1,x:27.25,y:22.075}},{t:this.shape_2,p:{scaleX:1,scaleY:1,x:27.275,y:22.05}},{t:this.shape_1,p:{scaleX:1.5913,scaleY:1.5913,x:27.3524,y:16.0972}},{t:this.shape,p:{scaleX:1.5913,scaleY:1.5913,x:27.3922,y:29.9018}}]}).to({state:[{t:this.instance,p:{regY:0.1,scaleX:1.0995,scaleY:1.0991,y:23.75}},{t:this.shape_7,p:{scaleX:1.9096,scaleY:1.9096,x:16.3668,y:21.6975}},{t:this.shape_6,p:{scaleX:1.9096,scaleY:1.9096,x:16.3668,y:21.6975}},{t:this.shape_5,p:{scaleX:1.9095,scaleY:1.9095,x:16.5103,y:14.5371}},{t:this.shape_4,p:{scaleX:1.9095,scaleY:1.9095,x:16.5581,y:31.1016}},{t:this.shape_3,p:{scaleX:1.2,scaleY:1.2,x:27.9691,y:21.7472}},{t:this.shape_2,p:{scaleX:1.2,scaleY:1.2,x:27.9991,y:21.7172}},{t:this.shape_1,p:{scaleX:1.9095,scaleY:1.9095,x:27.9627,y:14.4868}},{t:this.shape,p:{scaleX:1.9095,scaleY:1.9095,x:28.0104,y:31.0519}}]},1).to({state:[{t:this.instance,p:{regY:0,scaleX:0.9163,scaleY:0.9159,y:23.7}},{t:this.shape_7,p:{scaleX:1.5913,scaleY:1.5913,x:17.6056,y:22.0646}},{t:this.shape_6,p:{scaleX:1.5913,scaleY:1.5913,x:17.6056,y:22.0646}},{t:this.shape_5,p:{scaleX:1.5912,scaleY:1.5912,x:17.7253,y:16.0976}},{t:this.shape_4,p:{scaleX:1.5912,scaleY:1.5912,x:17.7651,y:29.9013}},{t:this.shape_3,p:{scaleX:1,scaleY:1,x:27.25,y:22.075}},{t:this.shape_2,p:{scaleX:1,scaleY:1,x:27.275,y:22.05}},{t:this.shape_1,p:{scaleX:1.5913,scaleY:1.5913,x:27.3524,y:16.0972}},{t:this.shape,p:{scaleX:1.5913,scaleY:1.5913,x:27.3922,y:29.9018}}]},1).to({state:[{t:this.instance,p:{regY:0,scaleX:0.9163,scaleY:0.9159,y:23.7}},{t:this.shape_7,p:{scaleX:1.5913,scaleY:1.5913,x:17.6056,y:22.0646}},{t:this.shape_6,p:{scaleX:1.5913,scaleY:1.5913,x:17.6056,y:22.0646}},{t:this.shape_5,p:{scaleX:1.5912,scaleY:1.5912,x:17.7253,y:16.0976}},{t:this.shape_4,p:{scaleX:1.5912,scaleY:1.5912,x:17.7651,y:29.9013}},{t:this.shape_3,p:{scaleX:1,scaleY:1,x:27.25,y:22.075}},{t:this.shape_2,p:{scaleX:1,scaleY:1,x:27.275,y:22.05}},{t:this.shape_1,p:{scaleX:1.5913,scaleY:1.5913,x:27.3524,y:16.0972}},{t:this.shape,p:{scaleX:1.5913,scaleY:1.5913,x:27.3922,y:29.9018}}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-4.8,-4.7,57.199999999999996,56.800000000000004);


(lib.butten_back_g_d5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer 1
	this.instance = new lib.butten_back_g_d4("synched",0);
	this.instance.setTransform(0,0.05);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.butten_back_g_d5, new cjs.Rectangle(-26,-25.8,52,51.7), null);


(lib.re_btn = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		playSound("sound145overtodown");
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(4));

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(212,231,252,0)","rgba(201,226,252,0.8)"],[0.008,1],-0.1,-3.6,-0.1,4.2).s().p("AAaAhIhXhMIB7AAIAAA3QABAbgMAEIgEABQgKAAgLgLg");
	this.shape.setTransform(-8.821,3.786);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["rgba(212,231,252,0)","rgba(201,226,252,0.8)"],[0.008,1],-0.1,3.6,-0.1,-4.2).s().p("Ag9AsIBXhMQAOgOALAEQAMAEgBAbIAAA3g");
	this.shape_1.setTransform(-8.821,-5.936);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AAfBXIhchPQgGgFAAgDQAAgFAFgFIAAABIBdhNQAQgOALADQALAFgBAbIAACDQABAcgLADIAAAAIgEABQgKAAgNgLg");
	this.shape_2.setTransform(-9.091,-0.9991);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#3167CC").s().p("AAYBeIhchQIAAABQgKgIAAgHQAAgIAJgIIBdhNQAVgTAQAHQASAEgBAkIAACDQABAkgSAEIAAAAIgHACQgOAAgQgOgAhDAAQAAADAGAFIBcBPQAQANALgDIAAAAQALgDgBgcIAAiDQABgbgLgFQgLgDgQAOIhdBNIAAgBQgFAFAAAFg");
	this.shape_3.setTransform(-9.0974,-0.9935);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.lf(["rgba(212,231,252,0)","rgba(201,226,252,0.8)"],[0.008,1],-0.1,-3.6,-0.1,4.2).s().p("AAaAhIhXhMIB6AAIAAA3QACAbgMAEIgEABQgJAAgMgLg");
	this.shape_4.setTransform(2.6087,3.786);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.lf(["rgba(212,231,252,0)","rgba(201,226,252,0.8)"],[0.008,1],-0.1,3.6,-0.1,-4.2).s().p("Ag9AsIBXhMQAOgOALAEQAMAEgCAbIAAA3g");
	this.shape_5.setTransform(2.6087,-5.936);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#3167CC").s().p("AAYBeIhchQIAAABQgKgIAAgHQAAgIAJgIIBdhNQAVgTAQAHQASAEgBAkIAACDQABAkgSAEIAAAAIgHACQgOAAgQgOgAhDAAQAAADAGAFIBcBPQAQANALgDIAAAAQALgDgBgcIAAiDQABgbgLgFQgLgDgQAOIhdBNIAAgBQgFAFAAAFg");
	this.shape_6.setTransform(2.3526,-0.9935);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AAfBXIhchPQgGgFAAgDQAAgFAFgFIAAABIBdhNQAQgOALADQALAFgBAbIAACDQABAcgLADIAAAAIgEABQgKAAgNgLg");
	this.shape_7.setTransform(2.359,-0.9991);

	this.instance = new lib.butten_back_g_d5("synched",0);
	this.instance.setTransform(0.05,-0.05,0.935,0.9346);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.lf(["rgba(212,231,252,0)","rgba(201,226,252,0.8)"],[0.008,1],0,-3.7,0,4).s().p("AAaAhIhXhMIB7AAIAAA3QABAbgMAEIgEABQgKAAgLgLg");
	this.shape_8.setTransform(-10.583,4.5423,1.1998,1.1998);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.lf(["rgba(212,231,252,0)","rgba(201,226,252,0.8)"],[0.008,1],0,3.7,0,-4).s().p("Ag9AsIBXhMQAOgOALAEQAMAEgBAbIAAA3g");
	this.shape_9.setTransform(-10.583,-7.1218,1.1998,1.1998);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.lf(["rgba(212,231,252,0)","rgba(201,226,252,0.8)"],[0.008,1],-0.2,-3.7,-0.2,4).s().p("AAaAhIhXhMIB6AAIAAA3QACAbgMAEIgEABQgJAAgMgLg");
	this.shape_10.setTransform(3.1297,4.5423,1.1998,1.1998);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.lf(["rgba(212,231,252,0)","rgba(201,226,252,0.8)"],[0.008,1],-0.2,3.7,-0.2,-4).s().p("Ag9AsIBXhMQAOgOALAEQAMAEgCAbIAAA3g");
	this.shape_11.setTransform(3.1297,-7.1218,1.1998,1.1998);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{regX:0,scaleX:0.935,scaleY:0.9346,x:0.05,y:-0.05}},{t:this.shape_7,p:{scaleX:1,scaleY:1,x:2.359,y:-0.9991}},{t:this.shape_6,p:{scaleX:1,scaleY:1,x:2.3526,y:-0.9935}},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3,p:{scaleX:1,scaleY:1,x:-9.0974,y:-0.9935}},{t:this.shape_2,p:{scaleX:1,scaleY:1,x:-9.091,y:-0.9991}},{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.instance,p:{regX:0.1,scaleX:1.1219,scaleY:1.1214,x:0.1,y:0}},{t:this.shape_6,p:{scaleX:1.1998,scaleY:1.1998,x:2.8228,y:-1.192}},{t:this.shape_7,p:{scaleX:1.1998,scaleY:1.1998,x:2.8304,y:-1.1988}},{t:this.shape_11},{t:this.shape_10},{t:this.shape_2,p:{scaleX:1.1998,scaleY:1.1998,x:-10.9078,y:-1.1988}},{t:this.shape_3,p:{scaleX:1.1998,scaleY:1.1998,x:-10.9154,y:-1.192}},{t:this.shape_9},{t:this.shape_8}]},1).to({state:[{t:this.instance,p:{regX:0,scaleX:0.935,scaleY:0.9346,x:0.05,y:-0.05}},{t:this.shape_7,p:{scaleX:1,scaleY:1,x:2.359,y:-0.9991}},{t:this.shape_6,p:{scaleX:1,scaleY:1,x:2.3526,y:-0.9935}},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3,p:{scaleX:1,scaleY:1,x:-9.0974,y:-0.9935}},{t:this.shape_2,p:{scaleX:1,scaleY:1,x:-9.091,y:-0.9991}},{t:this.shape_1},{t:this.shape}]},1).to({state:[{t:this.instance,p:{regX:0,scaleX:0.935,scaleY:0.9346,x:0.05,y:-0.05}},{t:this.shape_6,p:{scaleX:1,scaleY:1,x:2.3526,y:-0.9935}},{t:this.shape_7,p:{scaleX:1,scaleY:1,x:2.359,y:-0.9991}},{t:this.shape_5},{t:this.shape_4},{t:this.shape_2,p:{scaleX:1,scaleY:1,x:-9.091,y:-0.9991}},{t:this.shape_3,p:{scaleX:1,scaleY:1,x:-9.0974,y:-0.9935}},{t:this.shape_1},{t:this.shape}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-29.1,-28.9,58.2,58);


(lib.play_btn = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		playSound("sound145overtodown");
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(4));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(212,231,252,0)","rgba(201,226,252,0.8)"],[0.008,1],0,-2.8,0,3).s().p("AgmAgQgIgDABgUIAAgpIBbAAIhBA5QgIAIgHAAIgEgBg");
	this.shape.setTransform(24.4012,27.7332,1.5249,1.5249);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["rgba(212,231,252,0)","rgba(201,226,252,0.8)"],[0.008,1],0,2.8,0,-3).s().p("AgtAhIAAgpQgBgUAIgDQAIgDALAKIBBA5g");
	this.shape_1.setTransform(24.4012,16.6967,1.5249,1.5249);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgqBJIgBAAQgIgDABgVIAAhhQgBgVAJgDQAIgCAMAKIBFA5QAEADAAAEQAAACgEAEIhFA7QgKAIgHAAIgDAAg");
	this.shape_2.setTransform(24.5916,22.3294,1.525,1.525);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#3167CC").s().p("AgtBPQgNgCABgcIAAhhQgBgbANgDQANgFAPAOIBGA5QAGAGAAAGQAAAFgHAGIAAAAIhFA7QgMALgJAAIgHgCgAgqhIQgJADABAVIAABhQgBAVAIADIABAAQAIACAMgKIBFg7QAEgEAAgCQAAgEgEgDIhFg5QgKgIgHAAIgDAAg");
	this.shape_3.setTransform(24.5975,22.3294,1.525,1.525);

	this.instance = new lib.butten_back_g_d5("synched",0);
	this.instance.setTransform(23.8,23.65,0.9163,0.9159);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{regY:0,scaleX:0.9163,scaleY:0.9159,y:23.65}},{t:this.shape_3,p:{scaleX:1.525,scaleY:1.525,x:24.5975,y:22.3294}},{t:this.shape_2,p:{scaleX:1.525,scaleY:1.525,x:24.5916,y:22.3294}},{t:this.shape_1,p:{scaleX:1.5249,scaleY:1.5249,x:24.4012,y:16.6967}},{t:this.shape,p:{scaleX:1.5249,scaleY:1.5249,x:24.4012,y:27.7332}}]}).to({state:[{t:this.instance,p:{regY:0.1,scaleX:1.0995,scaleY:1.0991,y:23.7}},{t:this.shape_3,p:{scaleX:1.83,scaleY:1.83,x:24.757,y:22.0353}},{t:this.shape_2,p:{scaleX:1.83,scaleY:1.83,x:24.7499,y:22.0353}},{t:this.shape_1,p:{scaleX:1.8299,scaleY:1.8299,x:24.5214,y:15.276}},{t:this.shape,p:{scaleX:1.8299,scaleY:1.8299,x:24.5214,y:28.5199}}]},1).to({state:[{t:this.instance,p:{regY:0,scaleX:0.9163,scaleY:0.9159,y:23.65}},{t:this.shape_3,p:{scaleX:1.525,scaleY:1.525,x:24.5975,y:22.3294}},{t:this.shape_2,p:{scaleX:1.525,scaleY:1.525,x:24.5916,y:22.3294}},{t:this.shape_1,p:{scaleX:1.5249,scaleY:1.5249,x:24.4012,y:16.6967}},{t:this.shape,p:{scaleX:1.5249,scaleY:1.5249,x:24.4012,y:27.7332}}]},1).to({state:[{t:this.instance,p:{regY:0,scaleX:0.9163,scaleY:0.9159,y:23.65}},{t:this.shape_3,p:{scaleX:1.525,scaleY:1.525,x:24.5975,y:22.3294}},{t:this.shape_2,p:{scaleX:1.525,scaleY:1.525,x:24.5916,y:22.3294}},{t:this.shape_1,p:{scaleX:1.5249,scaleY:1.5249,x:24.4012,y:16.6967}},{t:this.shape,p:{scaleX:1.5249,scaleY:1.5249,x:24.4012,y:27.7332}}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-4.8,-4.7,57.199999999999996,56.800000000000004);


(lib.next_btn = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		playSound("sound145overtodown");
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(4));

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(212,231,252,0)","rgba(201,226,252,0.8)"],[0.008,1],0.1,-3.6,0.1,4.2).s().p("AgyArQgMgEABgbIAAg3IB7AAIhXBNQgLAKgJAAIgFgBg");
	this.shape.setTransform(6.771,3.6457);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["rgba(212,231,252,0)","rgba(201,226,252,0.8)"],[0.008,1],0.1,3.6,0.1,-4.2).s().p("Ag9AsIAAg2QgBgcAMgEQALgEAOAOIBXBMg");
	this.shape_1.setTransform(6.771,-6.0707);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("Ag5BhIAAAAQgLgDABgcIAAiCQgBgcALgFQALgDAQAOIBdBNIAAgBQAFAFAAAFQAAADgGAFIhcBQQgNAKgJAAIgFgBg");
	this.shape_2.setTransform(7.041,-1.1482);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#3167CC").s().p("Ag9BqIABAAQgTgEACgkIAAiCQgCgkASgFQARgGAVASIBdBNQAJAIAAAIQAAAHgKAIIAAgBIhcBQQgQANgOAAIgIgBgAg5hhQgLAFABAcIAACCQgBAcALADIAAAAQALADAQgMIBchQQAGgFAAgDQAAgFgFgFIAAABIhdhNQgNgLgKAAIgEAAg");
	this.shape_3.setTransform(7.0442,-1.1201);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.lf(["rgba(212,231,252,0)","rgba(201,226,252,0.8)"],[0.008,1],0.1,-3.6,0.1,4.2).s().p("AgyArQgMgEABgbIAAg3IB7AAIhXBNQgLAKgJAAIgFgBg");
	this.shape_4.setTransform(-4.679,3.6457);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.lf(["rgba(212,231,252,0)","rgba(201,226,252,0.8)"],[0.008,1],0.1,3.6,0.1,-4.2).s().p("Ag9AsIAAg2QgBgcAMgEQALgEAOAOIBXBMg");
	this.shape_5.setTransform(-4.679,-6.0707);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("Ag5BhIAAAAQgLgDABgcIAAiCQgBgcALgFQALgDAQAOIBdBNIAAgBQAFAFAAAFQAAADgGAFIhcBQQgNAKgJAAIgFgBg");
	this.shape_6.setTransform(-4.409,-1.1482);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#3167CC").s().p("Ag8BqIAAAAQgSgEABgkIAAiCQgBgkASgFQAQgGAVASIBdBNQAJAIAAAIQAAAHgKAIIAAgBIhcBQQgQANgOAAIgHgBgAg5hhQgLAFABAcIAACCQgBAcALADIAAAAQALADAQgMIBchQQAGgFAAgDQAAgFgFgFIAAABIhdhNQgNgLgKAAIgEAAg");
	this.shape_7.setTransform(-4.4026,-1.1201);

	this.instance = new lib.butten_back_g_d5("synched",0);
	this.instance.setTransform(0.05,-0.05,0.935,0.9346);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.lf(["rgba(212,231,252,0)","rgba(201,226,252,0.8)"],[0.008,1],0,-3.7,0,4).s().p("AgyArQgMgEABgbIAAg3IB7AAIhXBNQgLAKgJAAIgFgBg");
	this.shape_8.setTransform(8.1235,4.374,1.1998,1.1998);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.lf(["rgba(212,231,252,0)","rgba(201,226,252,0.8)"],[0.008,1],0,3.7,0,-4).s().p("Ag9AsIAAg2QgBgcAMgEQALgEAOAOIBXBMg");
	this.shape_9.setTransform(8.1235,-7.2834,1.1998,1.1998);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.lf(["rgba(212,231,252,0)","rgba(201,226,252,0.8)"],[0.008,1],0.2,-3.7,0.2,4).s().p("AgyArQgMgEABgbIAAg3IB7AAIhXBNQgLAKgJAAIgFgBg");
	this.shape_10.setTransform(-5.6136,4.374,1.1998,1.1998);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.lf(["rgba(212,231,252,0)","rgba(201,226,252,0.8)"],[0.008,1],0.2,3.7,0.2,-4).s().p("Ag9AsIAAg2QgBgcAMgEQALgEAOAOIBXBMg");
	this.shape_11.setTransform(-5.6136,-7.2834,1.1998,1.1998);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{regX:0,scaleX:0.935,scaleY:0.9346,x:0.05,y:-0.05}},{t:this.shape_7,p:{scaleX:1,scaleY:1,x:-4.4026,y:-1.1201}},{t:this.shape_6,p:{scaleX:1,scaleY:1,x:-4.409,y:-1.1482}},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3,p:{scaleX:1,scaleY:1,x:7.0442,y:-1.1201}},{t:this.shape_2,p:{scaleX:1,scaleY:1,x:7.041,y:-1.1482}},{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.instance,p:{regX:0.1,scaleX:1.1219,scaleY:1.1214,x:0.1,y:0}},{t:this.shape_7,p:{scaleX:1.1998,scaleY:1.1998,x:-5.2825,y:-1.344}},{t:this.shape_6,p:{scaleX:1.1998,scaleY:1.1998,x:-5.2901,y:-1.3777}},{t:this.shape_11},{t:this.shape_10},{t:this.shape_3,p:{scaleX:1.1998,scaleY:1.1998,x:8.452,y:-1.344}},{t:this.shape_2,p:{scaleX:1.1998,scaleY:1.1998,x:8.4481,y:-1.3777}},{t:this.shape_9},{t:this.shape_8}]},1).to({state:[{t:this.instance,p:{regX:0,scaleX:0.935,scaleY:0.9346,x:0.05,y:-0.05}},{t:this.shape_7,p:{scaleX:1,scaleY:1,x:-4.4026,y:-1.1201}},{t:this.shape_6,p:{scaleX:1,scaleY:1,x:-4.409,y:-1.1482}},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3,p:{scaleX:1,scaleY:1,x:7.0442,y:-1.1201}},{t:this.shape_2,p:{scaleX:1,scaleY:1,x:7.041,y:-1.1482}},{t:this.shape_1},{t:this.shape}]},1).to({state:[{t:this.instance,p:{regX:0,scaleX:0.935,scaleY:0.9346,x:0.05,y:-0.05}},{t:this.shape_7,p:{scaleX:1,scaleY:1,x:-4.4026,y:-1.1201}},{t:this.shape_6,p:{scaleX:1,scaleY:1,x:-4.409,y:-1.1482}},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3,p:{scaleX:1,scaleY:1,x:7.0442,y:-1.1201}},{t:this.shape_2,p:{scaleX:1,scaleY:1,x:7.041,y:-1.1482}},{t:this.shape_1},{t:this.shape}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-29.1,-28.9,58.2,58);


// stage content:
(lib.photolysis_HTML5Canvas = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0,2,365,527,797,1179,1427,1642,1974,2329,2822];
	this.streamSoundSymbolsList[2] = [{id:"albnaaaalthoaae1",startFrame:2,endFrame:362,loop:1,offset:0}];
	this.streamSoundSymbolsList[365] = [{id:"albnaaaalthoaae4",startFrame:365,endFrame:504,loop:1,offset:0}];
	this.streamSoundSymbolsList[527] = [{id:"albnaaaalthoaae5",startFrame:527,endFrame:792,loop:1,offset:0}];
	this.streamSoundSymbolsList[797] = [{id:"albnaaaalthoaae6",startFrame:797,endFrame:1166,loop:1,offset:0}];
	this.streamSoundSymbolsList[1179] = [{id:"albnaaaalthoaae7",startFrame:1179,endFrame:1397,loop:1,offset:0}];
	this.streamSoundSymbolsList[1427] = [{id:"albnaaaalthoaae8",startFrame:1427,endFrame:1617,loop:1,offset:0}];
	this.streamSoundSymbolsList[1642] = [{id:"albnaaaalthoaae9",startFrame:1642,endFrame:1962,loop:1,offset:0}];
	this.streamSoundSymbolsList[1974] = [{id:"albnaaaalthoaae10",startFrame:1974,endFrame:2308,loop:1,offset:0}];
	this.streamSoundSymbolsList[2329] = [{id:"albnaaaalthoaae11",startFrame:2329,endFrame:2822,loop:1,offset:0}];
	this.streamSoundSymbolsList[2822] = [{id:"albnaaaalthoaae18",startFrame:2822,endFrame:3053,loop:1,offset:0}];
	// timeline functions:
	this.frame_0 = function() {
		this.clearAllSoundStreams();
		 
		var root = this;
		
		root.stop_btn.on("click", function () {
		    root.stop();
		});
		
		root.play_btn.on("click", function () {
		    root.play();
		});
		
		root.next_btn.on("click", function () {
		root.gotoAndPlay(root.currentFrame + 50);
			});
			
		root.back_btn.on("click", function () {
		root.gotoAndPlay(root.currentFrame - 50);
			});
		this.stop();
		
		this.btn1.on("click", function () {
		    this.gotoAndPlay(2);
		}.bind(this));
	}
	this.frame_2 = function() {
		var soundInstance = playSound("albnaaaalthoaae1",0);
		this.InsertIntoSoundStreamData(soundInstance,2,362,1);
	}
	this.frame_365 = function() {
		var soundInstance = playSound("albnaaaalthoaae4",0);
		this.InsertIntoSoundStreamData(soundInstance,365,504,1);
	}
	this.frame_527 = function() {
		var soundInstance = playSound("albnaaaalthoaae5",0);
		this.InsertIntoSoundStreamData(soundInstance,527,792,1);
	}
	this.frame_797 = function() {
		var soundInstance = playSound("albnaaaalthoaae6",0);
		this.InsertIntoSoundStreamData(soundInstance,797,1166,1);
	}
	this.frame_1179 = function() {
		var soundInstance = playSound("albnaaaalthoaae7",0);
		this.InsertIntoSoundStreamData(soundInstance,1179,1397,1);
	}
	this.frame_1427 = function() {
		var soundInstance = playSound("albnaaaalthoaae8",0);
		this.InsertIntoSoundStreamData(soundInstance,1427,1617,1);
	}
	this.frame_1642 = function() {
		var soundInstance = playSound("albnaaaalthoaae9",0);
		this.InsertIntoSoundStreamData(soundInstance,1642,1962,1);
	}
	this.frame_1974 = function() {
		var soundInstance = playSound("albnaaaalthoaae10",0);
		this.InsertIntoSoundStreamData(soundInstance,1974,2308,1);
	}
	this.frame_2329 = function() {
		var soundInstance = playSound("albnaaaalthoaae11",0);
		this.InsertIntoSoundStreamData(soundInstance,2329,2822,1);
	}
	this.frame_2822 = function() {
		var soundInstance = playSound("albnaaaalthoaae18",0);
		this.InsertIntoSoundStreamData(soundInstance,2822,3053,1);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2).call(this.frame_2).wait(363).call(this.frame_365).wait(162).call(this.frame_527).wait(270).call(this.frame_797).wait(382).call(this.frame_1179).wait(248).call(this.frame_1427).wait(215).call(this.frame_1642).wait(332).call(this.frame_1974).wait(355).call(this.frame_2329).wait(493).call(this.frame_2822).wait(9050));

	// butns
	this.play_btn = new lib.play_btn();
	this.play_btn.name = "play_btn";
	this.play_btn.setTransform(198.55,769.15,1,1,0,0,0,23.8,23.7);
	new cjs.ButtonHelper(this.play_btn, 0, 1, 2, false, new lib.play_btn(), 3);

	this.stop_btn = new lib.stop_btn();
	this.stop_btn.name = "stop_btn";
	this.stop_btn.setTransform(256.95,769.2,1,1,0,0,0,23.8,23.7);
	new cjs.ButtonHelper(this.stop_btn, 0, 1, 2, false, new lib.stop_btn(), 3);

	this.back_btn = new lib.re_btn();
	this.back_btn.name = "back_btn";
	this.back_btn.setTransform(140.35,769.1,0.968,0.968,0,0,0,0.2,0.1);
	new cjs.ButtonHelper(this.back_btn, 0, 1, 2, false, new lib.re_btn(), 3);

	this.next_btn = new lib.next_btn();
	this.next_btn.name = "next_btn";
	this.next_btn.setTransform(315.6,769.1,0.968,0.968,0,0,0,0.2,0.2);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.next_btn},{t:this.back_btn},{t:this.stop_btn},{t:this.play_btn}]},1).to({state:[]},11849).wait(22));

	// Layer_16
	this.instance = new lib.ksdksdfksdfskfeds("synched",14,false);
	this.instance.setTransform(466.7,410.9,1.4002,1.6419,0,0,0,85.5,92.4);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2823).to({_off:false},0).to({_off:true},231).wait(8818));

	// Layer_10
	this.instance_1 = new lib.argadegadrgrggrg("synched",0,false);
	this.instance_1.setTransform(289.3,375.45,0.3456,0.3828,0,0,0,0.3,0.1);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1642).to({_off:false},0).wait(130).to({startPosition:130},0).to({scaleX:0.6566,scaleY:0.7274,x:193.3,y:375.4,startPosition:146},16).wait(118).to({startPosition:264},0).to({regX:0.4,regY:0.2,scaleX:0.9192,scaleY:1.0183,x:63.3,y:397.45,startPosition:276},12).wait(888).to({startPosition:1164},0).to({alpha:0,startPosition:1182},18).to({_off:true},4).wait(9044));

	// Layer_11
	this.instance_2 = new lib.zcsdsdsaddfsdfsfgsgf("synched",0,false);
	this.instance_2.setTransform(380.5,283.35,1.4,1.4);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1405).to({_off:false},0).wait(225).to({startPosition:203},0).to({alpha:0},14).to({_off:true},1).wait(10227));

	// Layer_12
	this.instance_3 = new lib.vxxxnn("synched",0);
	this.instance_3.setTransform(210.55,389.4,0.32,0.32);
	this.instance_3.alpha = 0;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(487).to({_off:false},0).to({regY:0.1,scaleX:0.384,scaleY:0.384,x:268.55,alpha:1,startPosition:7},7).wait(147).to({startPosition:154},0).to({regX:0.1,scaleX:0.576,scaleY:0.576,x:300.8,y:201.3,startPosition:163},9).wait(124).to({startPosition:287},0).to({regY:0.2,scaleX:0.864,scaleY:0.864,x:340.85,y:181.3,startPosition:297},10).wait(16).to({startPosition:313},0).to({regX:0.2,regY:0.3,scaleX:0.6911,scaleY:0.6911,x:212.85,y:263.35,startPosition:327},14).wait(107).to({startPosition:434},0).to({regX:0.6,regY:0.6,scaleX:0.2831,scaleY:0.2831,x:284.85,y:367.4,startPosition:445},11).wait(105).to({startPosition:550},0).to({regX:0.7,regY:0.7,scaleX:0.3963,scaleY:0.3963,x:284.9,y:367.45,startPosition:561},11).wait(92).to({startPosition:653},0).to({regX:0.8,scaleX:1.0873,scaleY:1.0873,x:158.75,y:341.45,startPosition:662},9).wait(43).to({startPosition:705},0).to({regX:1,regY:0.8,scaleX:0.3914,scaleY:0.3914,x:204.75,y:385.4,startPosition:718},13).to({_off:true},182).wait(10485));

	// 1
	this.instance_4 = new lib.jSvjHvhJvjkSDFvSDvsdv("synched",0);
	this.instance_4.setTransform(210.55,389.4,0.32,0.32);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(362).to({_off:false},0).wait(117).to({startPosition:0},0).to({alpha:0},13).to({_off:true},1).wait(11379));

	// txt
	this.instance_5 = new lib.txt1("synched",0);
	this.instance_5.setTransform(383.45,-18.7,16,16,0,0,0,8.3,3.2);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(264).to({_off:false},0).to({scaleX:12,scaleY:12,x:241.35,y:177.35},14).to({_off:true},84).wait(11510));

	// 1
	this.instance_6 = new lib.intro("synched",0);
	this.instance_6.setTransform(488.75,365.45,1.4172,1.4469,0,0,0,91.9,79.4);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1).to({_off:false},0).to({_off:true},361).wait(11510));

	// BG
	this.instance_7 = new lib.Path_1();
	this.instance_7.setTransform(240,384.05,0.48,1.0334,0,0,0,500,402.5);
	this.instance_7.alpha = 0.3984;

	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#515A61","#666666","#2A2E35","#23262D"],[0,0.314,0.733,1],0,0,0,0,0,646.3).s().p("EhOHA+5MAAAh9xMCcPAAAMAAAB9xg");
	this.shape.setTransform(239.9979,384.0625,0.48,1.0334);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape},{t:this.instance_7}]},1).wait(11871));

	// Layer_9
	this.instance_8 = new lib.kjsbkjbkjsbgksjgsg("synched",0);
	this.instance_8.setTransform(241.05,40);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).to({_off:true},1).wait(11871));

	// cover
	this.btn1 = new lib.COVER_1();
	this.btn1.name = "btn1";
	this.btn1.setTransform(240.05,476.55,0.9375,1.1728,0,0,0,0.1,0.1);
	new cjs.ButtonHelper(this.btn1, 0, 1, 2, false, new lib.COVER_1(), 3);

	this.timeline.addTween(cjs.Tween.get(this.btn1).to({_off:true},1).wait(11871));

	// BANNEE
	this.instance_9 = new lib.BANNER33("synched",0);
	this.instance_9.setTransform(239.4,62.85,0.3564,0.5198,0,180,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).to({_off:true},1).wait(11871));

	// BG
	this.instance_10 = new lib.Path_1();
	this.instance_10.setTransform(240,400,0.48,0.9938,0,0,0,500,402.5);
	this.instance_10.alpha = 0.3984;

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#515A61","#666666","#2A2E35","#23262D"],[0,0.314,0.733,1],0,0,0,0,0,646.3).s().p("EhOHA+5MAAAh9xMCcPAAAMAAAB9xg");
	this.shape_1.setTransform(239.9826,399.9942,0.48,0.9938);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.instance_10}]}).to({state:[]},1).wait(11871));

	// Layer_1
	this.btn1_1 = new lib.COVER_1();
	this.btn1_1.name = "btn1_1";
	this.btn1_1.setTransform(240.05,476.55,0.9375,1.1728,0,0,0,0.1,0.1);
	new cjs.ButtonHelper(this.btn1_1, 0, 1, 2, false, new lib.COVER_1(), 3);

	this.timeline.addTween(cjs.Tween.get(this.btn1_1).to({_off:true},1).wait(11871));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(-2311.1,-1745.4,5114.9,4613.6);
// library properties:
lib.properties = {
	id: '5EFD6F33AC70DD4D86EE94723AAF9115',
	width: 480,
	height: 800,
	fps: 25,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/_16024105.jpg?1788377545650", id:"_16024105"},
		{src:"images/_6dpi20.png?1788377545650", id:"_6dpi20"},
		{src:"images/COVER.jpg?1788377545650", id:"COVER"},
		{src:"images/Layer0.png?1788377545650", id:"Layer0"},
		{src:"images/Tomato_Branch_PNG_Clipart481.png?1788377545650", id:"Tomato_Branch_PNG_Clipart481"},
		{src:"sounds/albnaaaalthoaae1.mp3?1788377545650", id:"albnaaaalthoaae1"},
		{src:"sounds/albnaaaalthoaae10.mp3?1788377545650", id:"albnaaaalthoaae10"},
		{src:"sounds/albnaaaalthoaae11.mp3?1788377545650", id:"albnaaaalthoaae11"},
		{src:"sounds/albnaaaalthoaae18.mp3?1788377545650", id:"albnaaaalthoaae18"},
		{src:"sounds/albnaaaalthoaae4.mp3?1788377545650", id:"albnaaaalthoaae4"},
		{src:"sounds/albnaaaalthoaae5.mp3?1788377545650", id:"albnaaaalthoaae5"},
		{src:"sounds/albnaaaalthoaae6.mp3?1788377545650", id:"albnaaaalthoaae6"},
		{src:"sounds/albnaaaalthoaae7.mp3?1788377545650", id:"albnaaaalthoaae7"},
		{src:"sounds/albnaaaalthoaae8.mp3?1788377545650", id:"albnaaaalthoaae8"},
		{src:"sounds/albnaaaalthoaae9.mp3?1788377545650", id:"albnaaaalthoaae9"},
		{src:"sounds/yas.mp3?1788377545650", id:"yas"},
		{src:"sounds/sound145overtodown.mp3?1788377545650", id:"sound145overtodown"},
		{src:"sounds/no.mp3?1788377545650", id:"no"},
		{src:"sounds/sound31ideltoover.mp3?1788377545650", id:"sound31ideltoover"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['5EFD6F33AC70DD4D86EE94723AAF9115'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = document.documentElement.clientWidth || window.innerWidth;
			var ih = document.documentElement.clientHeight || window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;