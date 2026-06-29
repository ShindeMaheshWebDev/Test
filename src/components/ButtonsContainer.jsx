import bc from '../ButtonsContainer.module.css'
const ButtonsContainer=({onButtonClick})=>{
    const buttonNames=['c','1','2','+','3','4','-','5','6','*','7','8','/','=','9','0','.'];
    return(
        <>
        <div id="buttonsContainer" className={bc.buttonsContainer}>
            {buttonNames.map((item)=>{
                return <button className={bc.button} onClick={()=>onButtonClick(item)}>{item}</button>
            })}
    </div>
        </>
    )
}
export default ButtonsContainer;