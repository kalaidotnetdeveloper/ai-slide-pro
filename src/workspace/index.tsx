import { Outlet } from "react-router-dom"

const index = () => {
  return (
    <div>
        Im from the workspace pages

        <Outlet />
    </div>
  )
}

export default index