/* Fiction. These are the portions the characters chose to share. */
(function(root){
 const stories=[
  {title:"The crooked helicopter",label:"Samantha’s workshop",slug:"toy",names:["Samantha","Grandpa"],cues:["Watch the glue","Peek inside","Turn the rotor","Visit Grandpa →","Start the engine","Call the tower","Make room","Back to the lane"],pages:[
    "Grandpa used to fly helicopters. I’m making him one small enough to take to breakfast.",
    "I put my thumb on the roof to hold it while the glue dried. Now I’m on the roof forever.",
    "See the crooked little window? That’s his seat. I made it big enough for his elbow.",
    "I whispered to it, “I hope he plays with you when I’m not looking.”",
    "I waited until the school bus turned the corner. Then I moved the marmalade off the runway.",
    "Brrrrrrrrrrrrrrrrrrrrrrrrrr.",
    "Michelle, from the pantry. “Tower to aircraft. You have a passenger waiting at the sugar bowl.”",
    "She’d pressed her thumb into a little ball of bread. I put her next to me."
  ]},
  {title:"Coffee for two",label:"The blue kitchen",slug:"coffee",names:["The man in the kitchen","His brother"],cues:["Stay a minute","Lift the receiver","Ask him","Visit his brother →","Open the cupboard","Take a sip","Listen","Back to the lane"],pages:[
    "She wanted to walk alone. Fair enough. I’d made two coffees, though, and hers was the good one.",
    "On the bottom of the blue cup, in my brother’s handwriting, it still said “Give this back.”",
    "I dialed his number. He picked up on the second ring. “Who’s died?”",
    "“Nobody,” I said. “I was having coffee. Do you want to have some with me?”",
    "I said, “Hang on.” I got the red cup down. For years I’d kept it right where I could reach it.",
    "We drank in silence. Once, he sneezed so hard I could hear him wipe the table.",
    "“Well,” he said at last, “I suppose I’d better let you go.”",
    "I put the phone down beside the kettle. I wanted him to hear me make another."
  ]},
  {title:"WELCUM",label:"The proofreader’s quay",slug:"boat",names:["Arther, retired proofreader","The girl on the quay"],cues:["Read the sail","Find a pencil","Make a reply","Cross the water →","Catch the boat","Unfold it","Read the small print","Back to the lane"],pages:[
    "For forty years I was the little red line under words. On my first day off, a paper boat came in on the tide.",
    "WELCUM, said the sail. There was a girl on the quay watching to see what I’d do.",
    "I fetched my red pencil. The little girl’s shoulders went up around her ears.",
    "It was an excellent mast. I folded my retirement certificate around it and sent it back.",
    "The little gold boat came straight to me. He’d put a flag on the pencil.",
    "I could see printing through the paper. I asked if I could open it. He nodded.",
    "It said ARTHER, FOR A LIFETIME OF FAULTLESS SERVICE. And underneath, in very small writing …",
    "“Do you know how to make an aeroplane? I’ve got all afternoon.”"
  ]}
 ];
 function visit(mask,id,page){
   const safe=Number.isInteger(mask)&&mask>=0&&mask<8?mask:0;
   return page===7&&Number.isInteger(id)&&id>=0&&id<3?safe|(1<<id):safe;
 }
 const book={stories,visit};if(typeof module==='object')module.exports=book;else root.LaneBook=book
})(globalThis)
