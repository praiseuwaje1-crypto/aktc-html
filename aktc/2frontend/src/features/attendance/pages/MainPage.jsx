import useDocumentTitle from "../../../hooks/UseDocumentTitle";
import { useNavigate, useParams, Link } from "react-router-dom";
import { useAttendance } from "../hooks";

const MainPage = () => {
  useDocumentTitle("Attendances | AKTC");
  const navigate = useNavigate();
  const { attendances, loading, error } = useAttendance();
  return (
    <>
      <main className="main">

            <div className="stats">

                <div className="card">
                    <p>Class Average</p>
                    <h2>84.2%</h2>
                    <small className="green">+2.1%</small>
                </div>

                <div className="card"> 
                    <p>Pending Reviews</p>
                    <h2>12</h2>
                    <small>Assignments</small>
                </div>

                <div className="card">
                    <p>Top Performer</p>
                    <div className="student">
                        <div className="avatar">J</div>
                        <span>Julian Doe</span>
                    </div>
                </div>

                <div className="card">
                    <p>Next Milestone</p>
                    <h4>Final Exam</h4>
                    <small>In 14 Days</small>
                </div>

            </div>

            <div className="content">

               
                <div className="submissions">
                        <h3>Attendance</h3>

                        {attendances?.map((data) => (
                            <Link to={`edit/${data._id}`} key={data._id}>
                            <div className="row">
                                <img
                                src={`https://api.dicebear.com/10.x/shapes/svg?seed=${data._id}`}
                                alt="avatar"
                                />
                                <span className="mr-5">Attendance-{data._id}</span>
                                <span className="mr-5">
                                {data.student?.name}
                                <br />
                                <strong>{data.class?.title}</strong>
                                </span>

                                <span className={`status ${data.status}`}>
                                <strong>{data.status}</strong>
                                </span>
                            </div>
                            </Link>
                        ))}
                </div>

               
                <div className="right-panel">

                    <div className="grade-card">
                        <h3>Add Attendance</h3>

                        <button onClick={() => navigate(`new`)}>Add Attendance</button>
                    </div>

                    {/* <div className="insights">
                        <h4>Assignment Insights</h4>

                        <p>Completion Rate <span>88%</span></p>

                        <div className="progress">
                            <div className="fill"></div>
                        </div>

                        <p>Time to Grade (Avg) <strong>4.2 hrs</strong></p>
                    </div> */}

                </div>

            </div>

        </main>
    </>
  );
};

export default MainPage;
