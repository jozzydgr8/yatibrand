import {SafetyCertificateOutlined, ShoppingOutlined,CreditCardOutlined,MessageOutlined} from '@ant-design/icons';
const styles = {
    icons:{
        fontSize:"xx-large",
        
    }
}
export const Choose  = ()=>{
    return(
        <section style={{backgroundColor:'#f5f5f5'}}>
            <div className="container-fluid">
                <div className="row">

                    <div className="col-md-3" style={{display:'flex', flexDirection:'column', alignItems:"center", textAlign:"center"}}>
                        
                            <SafetyCertificateOutlined style={styles.icons}/>
                            <br/>
                            <h4>Lorem Title</h4>
                            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
                                Aliquid quae animi sit fugiat id sunt?
                            </p>
                        
                    </div>

                    <div className="col-md-3">
                        <div style={{display:'flex', flexDirection:'column', alignItems:"center", textAlign:"center"}}>
                            <MessageOutlined style={styles.icons}/>
                            <br/>
                            <h4>Lorem Title</h4>
                            <p style={{}}>Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
                                Aliquid quae animi sit fugiat id sunt?
                            </p>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div style={{display:'flex', flexDirection:'column', alignItems:"center", textAlign:"center"}}>
                            
                            <CreditCardOutlined style={styles.icons}/>
                            <br/>
                            <h4>Lorem Title</h4>
                            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
                                Aliquid quae animi sit fugiat id sunt?
                            </p>
                        </div>
                    </div>

                    <div className="col-md-3">
                        <div style={{display:'flex', flexDirection:'column', alignItems:"center", textAlign:"center"}}>
                            <ShoppingOutlined style={styles.icons}/>
                            <br/>
                            <h4>Lorem Title</h4>
                            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
                                Aliquid quae animi sit fugiat id sunt?
                            </p>
                        </div>
                    </div>

                    
                </div>
            </div>
        </section>
    )
}