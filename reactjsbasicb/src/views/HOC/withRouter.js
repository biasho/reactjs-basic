import { useNavigate, useParams, useLocation } from 'react-router-dom';

const withRouter = (Component) => {
    // Tên hàm này PHẢI viết hoa chữ cái đầu (vì nó trả về một Component)
    const Wrapper = (props) => {
        const navigate = useNavigate();
        const params = useParams();
        const location = useLocation();

        return (
            <Component
                {...props}
                router={{ navigate, params, location }}
            />
        );
    };

    return Wrapper;
}
export default withRouter