import { useParams } from "react-router-dom";

const project = () => {


  const { projectId } = useParams();
  return (
    <div>
        <h1>Im from the project page current projectid is:{projectId}</h1>
    </div>
  )
}

export default project