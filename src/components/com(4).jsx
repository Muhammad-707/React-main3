




export default function Com4(props) {
  return (
    <div style={{display:'flex',gap:'20px', backgroundColor:'white', width:'300px', alignItems:'flex-start', padding:'20px', borderRadius:'20px'}}>
        <img src={props.img} alt="" />
        <div>
            <h3>{props.h3}</h3>
            <p style={{color:'#8B8B8B', padding:'10px 50px 0 0'}}>{props.p}</p>
        </div>
    </div>
  );
}
