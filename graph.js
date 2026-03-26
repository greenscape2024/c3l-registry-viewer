function renderGraph(data){
const svg=d3.select("#graph");
svg.selectAll("*").remove();

const nodes=[];
const links=[];

data.forEach(d=>{
nodes.push({id:d.folder_name});
nodes.push({id:d.chat_name});
links.push({source:d.folder_name,target:d.chat_name});
});

const sim=d3.forceSimulation(nodes)
.force("link",d3.forceLink(links).id(d=>d.id))
.force("charge",d3.forceManyBody())
.force("center",d3.forceCenter(300,200));

const link=svg.selectAll("line")
.data(links).enter().append("line");

const node=svg.selectAll("circle")
.data(nodes).enter().append("circle").attr("r",5);

sim.on("tick",()=>{
link.attr("x1",d=>d.source.x)
.attr("y1",d=>d.source.y)
.attr("x2",d=>d.target.x)
.attr("y2",d=>d.target.y);

node.attr("cx",d=>d.x).attr("cy",d=>d.y);
});
}
