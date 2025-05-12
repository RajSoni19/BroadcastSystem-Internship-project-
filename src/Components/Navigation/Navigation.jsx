import React from 'react'
import Parent from '../General/Parent'
import { Routes, Route } from "react-router-dom";

function Navigation() {
  return (
    <>
          <Routes>
                {/* <Route element={<PublicRoute />}> */}
                {/* </Route> */}
                <Route path="/" element={ <Parent />} />
            </Routes>
    </>
  )
}

export default Navigation