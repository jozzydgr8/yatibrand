import Marquee from "react-fast-marquee"
import { productDemo } from "../../../data"
import { FlatButton } from "../../../shared/FlatButton"
export const FemaleWearMarquee = ()=>{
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
                <h2>Yati Only Fans</h2>
                <Marquee direction="right">
                {
                productDemo.filter(product=>product.category==='swimsuit').map((product, index)=>(
                    <div style={styles.container} key={index}>
                        <div style={{ borderRadius:'10px',width:"fitContent",backgroundColor:'#f5f5f5',backgroundImage:`url(${product.image})`, height:"300px", backgroundSize:"cover", backgroundPosition:'center', backgroundRepeat:"no-repeat"}}></div>
                        <div>
                            <h3>{product.title}</h3>
                            <p style={{color:"gray"}}>YATI</p>
                            <p>
                            <span style={{ textDecoration: 'line-through', color: 'gray', marginRight: '8px' }}>
                                ₦{(product.price * 1.3).toFixed(2)}
                            </span>
                            <span>₦{product.price.toFixed(2)}</span> <span style={{ color: 'white', background:"black", padding:"5px", borderRadius:"7px" }}>30% off</span>
                            </p>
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