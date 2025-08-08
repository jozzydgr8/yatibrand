
import { FlatButton } from '../../../shared/FlatButton'
import vidback from '../../../assets/yativideo.mp4'
import {  Space } from 'antd'
const styles = {
    section:{
        color:'white',
       background: 'linear-gradient(to right, rgba(30, 30, 30, 0.8), rgba(30, 30, 30, 0.2))'

    },
    
}
export const Header = ()=>{
    return(
        <section style={styles.section}>
            <div>
                <div className="video-background">
                    <video autoPlay muted loop playsInline>
                        <source src={vidback} type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                    <div className="content">
                            <div style={{display:'flex', flexDirection:"column",justifyContent:"center", height:"100%"}}>
                            <h1>YATI</h1>
                            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eveniet, aperiam.</p>
                            <Space wrap>
                                
                                <FlatButton title='Events' className='btn-light'/> 
                                    <div>
                                    
                                    <FlatButton title='View Products' className='btn-dark'/>
                                    
                                    
                                    </div>
                            
                            </Space>
                            <h3>Enjoy Up to 60% off</h3>
                            </div>

                    </div>
                </div>
                
            </div>
        </section>
    )
}