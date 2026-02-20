import React from 'react'
import Spinner from './spinner'
import PersonajesItem  from './Peronajesitem'

const PersonajesGrid = ({items, isLoading}) => {
 return isLoading ? (
    <Spinner />
 ) : (
    <section className='cards'>
        {items.map((item)=>(
            <PersonajesItem key={item.key} item={item} />
        ))}
    </section>
 )

 
}

export default PersonajesGrid