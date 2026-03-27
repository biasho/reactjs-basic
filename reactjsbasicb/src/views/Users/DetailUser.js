import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './DetailUser.scss'
const DetailUser = () => {
    // 1. Lấy id từ URL (ví dụ: /user/1)
    const { id } = useParams();
    const navigate = useNavigate();

    // 2. Khai báo state lưu dữ liệu
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // 3. Gọi API khi component render hoặc id thay đổi
    useEffect(() => {
        const fetchUser = async () => {
            setLoading(true);
            try {
                const url = `https://reqres.in/api/users/${id}`;
                const config = {
                    method: 'get', // Optional, defaults to get if not specified
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': 'Bearer mytoken',
                        'x-api-key': 'reqres_3db4678125474f28bc6ed2eda73ae836'
                    }
                };
                const response = await axios(url, {
                    method: config.method,
                    headers: config.headers
                });
                console.log(response.data.data.avatar);
                setUser(response.data.data);
            } catch (err) {
                setError("Không tìm thấy người dùng hoặc lỗi kết nối.");
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, [id]); // Chạy lại mỗi khi id trên URL thay đổi

    // 4. Xử lý giao diện các trạng thái
    if (loading) return <p>Đang tải thông tin...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;
    if (!user) return <p>Không có dữ liệu.</p>;

    return (

        <div className="detail-user-container" >
            <h2>Chi tiết người dùng</h2>
            <p><strong>Tên:</strong> {user.first_name} {user.last_name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <img src={user.avatar} crossorigin="anonymous" />
            <button onClick={() => navigate(-1)}>Quay lại</button>
        </div >
    );
};

export default DetailUser;
