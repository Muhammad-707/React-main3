

export default function Com2(props) {
  return (
    <div style={{display:'flex', flexDirection:'column',rowGap:'10px', alignItems:'center', justifyContent:'space-around'}}>
        <img style={props.imgStyle} src={props.img} alt="" />
        <h2>{props.h2}</h2>
        <p style={{color:'#8B8B8B', padding:'0 50px'}}>{props.p}</p>
    </div>
  );
}
