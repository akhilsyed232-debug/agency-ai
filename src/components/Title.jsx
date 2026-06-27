import React from 'react'

const Title = ({ title, desc }) => {
    return (
        <>
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white">{title}</h2>
            <p className="text-gray-600 dark:text-gray-5s00">{desc}</p>
        </>
    )
}

export default Title
