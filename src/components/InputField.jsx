// import { useState } from 'react';



// function InputField({ name, heading, placeholder, rightIcon, type = "text", alt, required, onChange, disabled, value, passwordIcon, showIcon, error, InputClass, inputContainerClass }) {
//     const [showPassword, setShowPassword] = useState(false)

//     const handleShowPassword = () => {
//         setShowPassword(!showPassword)
//     }

//     return (
//         <div>
//             <div className={`login-email-container ${inputContainerClass}`}>
//                 <p>{heading}</p>
//                 <input
//                     name={name}
//                     type={passwordIcon ? showPassword ? "text" : "password" : type}
//                     placeholder={placeholder}
//                     required={required}
//                     onChange={onChange}
//                     disabled={disabled}
//                     className={rightIcon ? "" : `input-without-icon, ${InputClass}`}
//                     value={value}
//                 />
               
//             </div>
//             {error && <p className="error">{error}</p>}
//         </div>
//     )
// }

// export default InputField


import { useState } from 'react';



function InputField({ name, heading, placeholder, rightIcon, type = "text", alt, required, onChange, disabled, value, passwordIcon, showIcon, error, InputClass, inputContainerClass , onKeyDown }) {
    const [showPassword, setShowPassword] = useState(false)

    const handleShowPassword = () => {
        setShowPassword(!showPassword)
    }

    return (
        <div>
            <div className={`login-email-container ${inputContainerClass}`}>
                <p>{heading}</p>
                <input
                    name={name}
                    type={passwordIcon ? showPassword ? "text" : "password" : type}
                    placeholder={placeholder}
                    required={required}
                    onChange={onChange}
                    disabled={disabled}
                    className={rightIcon ? "" : `input-without-icon, ${InputClass}`}
                    value={value}
                    onKeyDown={onKeyDown}
                />
                {
                    showIcon && (
                      
                            <img src={rightIcon} alt={alt} />
                      
                    )
                }
            </div>
            {error && <p className="error">{error}</p>}
        </div>
    )
}

export default InputField
