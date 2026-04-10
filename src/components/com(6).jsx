




export default function Com6(props) {
  return (
    <div style={{width:'220px', textAlign:'center'}}>
        <p style={{backgroundColor:'#F0FF44', padding:'8px 10px', borderRadius:'20px', width:'80px', margin:'0 0 0 50px', textAlign:'center',position:'absolute'}}>{props.p}</p>
        <img src={props.img} alt="" />
        <h3 style={{margin:'5px 0 20px 0', textAlign:'center'}}>{props.h3}</h3>
        <button style={{backgroundColor:'#4CAF50', color:'white',width:'200px', padding:'14px 0', border:'none', borderRadius:'20px'}}>Перейти в раздел</button>
    </div>
  );
}
