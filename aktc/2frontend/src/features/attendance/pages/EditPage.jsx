import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAttendance } from "../hooks";
import { updateData } from "../api/attendance";
import FormPage from "../components/form";

const EditPage = () => {
    const { id } = useParams();

    const { attendance, loading } = useAttendance(id);

    const [formData, setFormData] = useState({});

    useEffect(() => {
        if (attendance) {
        setFormData(attendance);
        }
    }, [attendance]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
        await updateData(data._id, formData);
        } catch (err) {
        console.error(err);
        }
    };

    if (loading) return <p>Loading...</p>;

    return (
        <FormPage
            formData={formData}
            setFormData={setFormData}
            onSubmit={handleSubmit}
            isEditing={true}
        />
    );
};

export default EditPage;