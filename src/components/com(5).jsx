


export default function Com5(props) {
  return (
    <div style={{backgroundColor:'white', width:'450px', padding:'20px', borderRadius:'20px'}}>
        <div style={{display:'flex', alignItems:'center',gap:'10px'}}>
            <img src={props.img} alt="" />
            <div>
                <h3>{props.h3}</h3>
                <p style={{color:'#8B8B8B',marginTop:'10px'}}>{props.p}</p>
            </div>
        </div>
        <p style={{color:'#8B8B8B', marginTop:'15px', padding:'0 20px 0 0'}}>{props.about}</p>
    </div>
  );
}
