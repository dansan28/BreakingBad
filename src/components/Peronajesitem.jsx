import React from 'react'

const Personajesitem = ({item, key}) => {
  return (
        <div className="card">
            <div className='card-inner'>
                <div className="card-front">
                    <img src={item.img} alt='' />
                </div>   
                <div className="card-back">
                    <h1>{item.name}</h1>
                    <u1>    
                        <li>
                            <strong>Actor:</strong> {item.portrayed}
                        </li>
                        <li>
                            <strong>Apodo:</strong> {item.nickname}
                        </li>
                        <li>
                            <strong>Fecha Nacimiento</strong> {item.birthday}
                        </li>
                    </u1>
                </div>
            </div>
        </div>

  )
}

export default Personajesitem
