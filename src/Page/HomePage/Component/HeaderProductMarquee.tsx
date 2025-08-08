import Marquee from "react-fast-marquee"
import { productDemo } from "../../../data"
import { FlatButton } from "../../../shared/FlatButton"
import { Space } from "antd"
export const HeaderProductMarquee = ()=>{
    const styles = {
         container : {
            minHeight:'450px',
            width:"300px",
            
            margin:'10px'
            
    }
    }
    return(
        <section>
            <div className="container-fluid">
                <h2>Shop Now</h2>
                
                <Marquee>
                {
                productDemo.filter(product=>product.category==='shirt').map((product, index)=>(
                    <div style={styles.container} key={index}>
                        <div style={{ borderRadius:'10px',width:"fitContent",backgroundColor:'#f5f5f5',backgroundImage:`url(${product.image})`, height:"300px", backgroundSize:"contain", backgroundPosition:'center', backgroundRepeat:"no-repeat"}}></div>
                        <div>
                            <h3>{product.title}</h3>
                            <p style={{color:"gray"}}>YATI</p>
                            <p>
                            <span style={{ textDecoration: 'line-through', color: 'gray', marginRight: '8px' }}>
                                ₦{(product.price * 1.3).toFixed(2)}
                            </span>
                            <span>₦{product.price.toFixed(2)}</span> <span style={{ color: 'white', background:"black", padding:"5px", borderRadius:"7px" }}>30% off</span>
                            </p>
                            {product.colors.map((color,index)=>(
                                <Space key={index} wrap>
                                    <div key={index} style={{background:`${color}`, padding:"10px", borderRadius:"100%", width:"fit-content", marginRight:"5px"}}> </div>
                                </Space>
                            ))}
                        </div>
                    </div>
                ))
                }
                </Marquee>
                <div>
                    <FlatButton title="View More" className="btn-outline-dark"/>
                </div>
                
                
            </div>
        </section>
    )
}