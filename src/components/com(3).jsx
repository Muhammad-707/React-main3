

export default function Com3(props) {
  return (
    <div style={{textAlign:'center'}}>
        <img style={props.imgStyle} src={props.img} alt="" />
        <div style={{backgroundColor:'white', width:'215px', borderRadius:'20px', padding:'20px 0', marginLeft:'10px', marginBottom:'20px'}}>
            <h3>{props.h2}</h3>
            <p style={{padding:'0 20px' , marginTop:'10px'}}>{props.p}</p>
        </div>
    </div>
  );
}
