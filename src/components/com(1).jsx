

export default function Com1(props) {
  return (
    <div style={{display:'flex',flexDirection:'column',rowGap:'10px',justifyContent:'center',alignItems:'center'}}>
        <img src={props.img} alt="" />
        <h1 style={{fontSize:'50px'}}>{props.h1}</h1>
        <p>{props.p}</p>
    </div>
  );
}
