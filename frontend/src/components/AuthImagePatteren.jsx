import React from 'react'

const AuthImagePatteren = ({title, subtitle }) => {
  return (
     <div className="flex items-center justify-center border-2 border-solid border-none p-12 min-h-[400px]">
      <div className="max-w-md text-center">
        <div className="grid grid-cols-3 gap-3 mb-8">
          {[...Array(9)].map((_, i) => (
            <div
              key={i}
              className={`aspect-square rounded-2xl bg-blue-400 ${i % 2 === 0 ? "animate-pulse" : ""}`}
            />
          ))}
        </div>
        <h2 className="text-2xl font-bold mb-4">{title}</h2>
        <p className="text-gray-400">{subtitle}</p>
      </div>
    </div>
  )
}

export default AuthImagePatteren
