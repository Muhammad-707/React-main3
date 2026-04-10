

import icon from "../assets/calendar 1 (1).png";


export default function Com7(props) {
  return (
    <div style={{display:'flex',flexDirection:'column',rowGap:'10px'}}>
        <div style={{marginBottom:'20px'}}>
            <img src={props.img} alt="" />
            <span style={{color:'white', backgroundColor:'#4CAF50',width:'160px',padding:'10px', borderRadius:'20px',display:'flex',alignItems:'center',gap:'10px'}}>
                <img src={icon} alt="" />
                <p>Август 24, 2021</p>
            </span>
        </div>
        <h3>{props.h3}</h3>
        <p style={{color:'#8B8B8B'}}>методы, направленные на избавление <br /> наркозависимого от физической и <br /> психологической тяги к наркотикам, <br /> а также на уменьшение </p>
        <h3 style={{color:'#4CAF50'}}>Подробнее</h3>
    </div>
  );
}
