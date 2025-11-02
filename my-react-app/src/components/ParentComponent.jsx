import { useState } from "react"

const ParentComponent = ({children}) => {
    return (
      <div className="container">
        {children}
      </div>
    )
}

export default ParentComponent