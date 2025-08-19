import '../style/components/custom-input.css'


const CustomInput = ({
    placeholder, 
    name, 
    ispassword = false,
    value,
    onChange
}) => {
    return(
        <div className='custom-input-container'>
            <label htmlFor={name} className='custom-input-label'>{name}:</label>
            <input 
                type={ispassword ? "password" : "text"}
                placeholder={placeholder} 
                className='custom-input'
                id={name}
                name={name}
                value={value}
                onChange={onChange}
            />
        </div>
    )
}

export default CustomInput;