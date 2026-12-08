export class FrameMetrics{
 constructor(capacity=72000){this.capacity=capacity;this.values=new Float32Array(capacity);this.reset()}
 reset(){this.cursor=0;this.count=0;this.totalCount=0;this.totalMs=0}
 add(ms){if(!Number.isFinite(ms)||ms<=0)return;this.values[this.cursor]=ms;this.cursor=(this.cursor+1)%this.capacity;this.count=Math.min(this.capacity,this.count+1);this.totalCount++;this.totalMs+=ms}
 summary(){const sorted=Array.from(this.values.subarray(0,this.count)).sort((a,b)=>a-b);const at=q=>sorted.length?Number(sorted[Math.ceil(q*sorted.length)-1].toFixed(2)):null;return {samples:this.count,totalFrames:this.totalCount,activeSeconds:Number((this.totalMs/1000).toFixed(2)),medianMs:at(.5),p95Ms:at(.95),maxMs:at(1),sampleWindowSeconds:Number((sorted.reduce((a,b)=>a+b,0)/1000).toFixed(2))}}
}
