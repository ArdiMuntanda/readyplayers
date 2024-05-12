import React from 'react'

function PrintPage() {
    function handlePrint() {
        window.print()
    }
    return(
        < button className="m-10  px-4 py-1 text-white bg-turquoise rounded" onClick={handlePrint}> Print </ button>
      )
}

export default PrintPage