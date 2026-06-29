import App1 from './Display.module.css'
const Display=(props)=>{
    return(
        <>
        <input type="text" id="display" className={App1.display} value={props.calVal} readOnly/>
        </>
    )
}
export default Display;