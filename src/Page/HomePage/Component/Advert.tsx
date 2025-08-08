import clothBackground from '../../../assets/yati-girl-sport.jpg';
import eventBackground from '../../../assets/yati-event.jpg'
const styles = {
    container:{
        minHeight:"600px", 
        width:'100%',
        backgroundSize:"cover",
        backgroundPosition:'center',
        backgroundRepeat:'no-repeat',
        marginBottom:"10px",
    }
}
export const Advert = ()=>{
    return(
        <section>
            <div >
                <div className="row">
                    <div className="col-md-6">
                        <div style={{...styles.container, backgroundImage:`url(${clothBackground})`}}>

                        </div>
                        
                    </div>
                    <div className="col-md-6">
                        <div style={{...styles.container, backgroundImage:`url(${eventBackground})`}}></div>
                    </div>
                </div>
            </div>
        </section>
    )
}