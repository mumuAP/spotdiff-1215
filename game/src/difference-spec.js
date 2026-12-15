// Centers and visible radii in painting coordinates. Labels appear in the solved report.
export const differences = [
 [
 [91,112,26,'extra','Gull'],
 [175,233,28,'flip','Sail'],
 [63,345,25,'color','Flower'],
 [240,65,25,'pattern','Valance'],
 [325,253,29,'count','Stripes'],
 [493,155,32,'text','Shop sign'],
 [542,302,29,'missing','Jam jar'],
 [225,463,28,'color','Icing'],
 [455,444,26,'position','Price tag']
 ],
 [
 [85,88,29,'light','Sun'],
 [243,123,30,'extra','Butterfly'],
 [480,66,27,'pattern','Chime'],
 [122,277,30,'color','Orchid'],
 [367,226,29,'flip','Finch'],
 [520,321,26,'count','Cactus'],
 [300,410,27,'text','Seed tin'],
 [93,475,26,'missing','Snail'],
 [452,490,25,'size','Bloom']
 ],
 [
 [89,84,21,'text','Carriage'],
 [245,157,23,'missing','Peak'],
 [410,103,23,'light','Sconce'],
 [531,220,25,'position','Tassel'],
 [139,242,22,'extra','Pine'],
 [282,312,21,'pattern','Cushion'],
 [420,380,21,'color','Book'],
 [210,445,23,'flip','Spoon'],
 [508,485,19,'count','Studs']
 ],
 [
 [84,84,20,'text','Depth'],
 [224,118,25,'extra','Jelly'],
 [381,83,21,'flip','Valve'],
 [529,166,20,'light','Signal'],
 [132,253,23,'color','Reef fish'],
 [289,291,19,'missing','Bubble'],
 [465,324,23,'pattern','Gauge'],
 [72,443,21,'count','Pearls'],
 [243,490,24,'position','Shell'],
 [426,457,21,'size','Specimen']
 ],
 [
 [81,101,19,'count','Cluster'],
 [212,160,19,'extra','Comet'],
 [340,85,17,'flip','Moon'],
 [513,131,17,'text','Volume'],
 [101,294,17,'pattern','Pennant'],
 [316,251,19,'position','Focus dial'],
 [485,327,16,'light','Candle'],
 [171,440,17,'color','Inkwell'],
 [389,480,16,'missing','Seal']
 ],
 [
 [72,82,14,'flip','Hands'],
 [236,74,16,'missing','Cog'],
 [380,137,15,'count','Notches'],
 [533,95,15,'color','Jewel'],
 [137,209,15,'text','Numeral'],
 [291,242,16,'pattern','Rosette'],
 [485,270,14,'light','Window'],
 [76,360,14,'extra','Key'],
 [213,434,15,'size','Weight'],
 [368,477,16,'position','Screw'],
 [525,412,18,'flip','Winder']
 ]
].map(list=>list.map(([x,y,r,type,label])=>({x,y,r,type,label,hit:Math.max(28,r+10)})))
