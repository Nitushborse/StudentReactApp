import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getAllStudents } from '../store/slices/studentSlice';
import { getAllStaff } from '../store/slices/staffSlice';
import { Users, GraduationCap, UserCheck, TrendingUp } from 'lucide-react';
import Navbar from '../components/Layout/Navbar';
import LoadingSpinner from '../components/UI/LoadingSpinner';

const Dashboard = () => {
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const { studentList, loading: studentLoading } = useSelector((state) => state.student);
    const { staffList } = useSelector((state) => state.staff);

    useEffect(() => {
        dispatch(getAllStudents());
        if (user?.isAdmin) {
            dispatch(getAllStaff());
        }
    }, [dispatch, user]);

    const stats = [
        {
            name: 'Total Students',
            value: studentList.length,
            icon: GraduationCap,
            color: 'bg-blue-500',
            bgColor: 'bg-blue-50',
            textColor: 'text-blue-600',
        },
        ...(user?.isAdmin
            ? [
                {
                    name: 'Total Staff',
                    value: staffList.length,
                    icon: Users,
                    color: 'bg-green-500',
                    bgColor: 'bg-green-50',
                    textColor: 'text-green-600',
                },
            ]
            : []),
        {
            name: 'Active Users',
            value: user?.isAdmin ? staffList.length + studentList.length : studentList.length,
            icon: UserCheck,
            color: 'bg-purple-500',
            bgColor: 'bg-purple-50',
            textColor: 'text-purple-600',
        },
        {
            name: 'Growth',
            value: '+12%',
            icon: TrendingUp,
            color: 'bg-orange-500',
            bgColor: 'bg-orange-50',
            textColor: 'text-orange-600',
        },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="mb-8 animate-fade-in">
                    <h1 className="text-3xl font-bold text-gray-900">
                        Welcome back, {user?.name}! 👋
                    </h1>
                    <p className="mt-2 text-gray-600">Here's what's happening with your students today.</p>
                </div>

                {studentLoading ? (
                    <LoadingSpinner />
                ) : (
                    <>
                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
                            {stats.map((stat, index) => (
                                <div
                                    key={stat.name}
                                    className="card hover:scale-105 transition-transform duration-300 animate-slide-up"
                                    style={{ animationDelay: `${index * 100}ms` }}
                                >
                                    <div className="flex items-center">
                                        <div className={`${stat.bgColor} rounded-lg p-3`}>
                                            <stat.icon className={`h-6 w-6 ${stat.textColor}`} />
                                        </div>
                                        <div className="ml-4">
                                            <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                                            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Recent Students */}
                        <div className="card animate-slide-up" style={{ animationDelay: '400ms' }}>
                            <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Students</h2>
                            {studentList.length === 0 ? (
                                <div className="text-center py-12">
                                    <GraduationCap className="mx-auto h-12 w-12 text-gray-400" />
                                    <h3 className="mt-2 text-sm font-medium text-gray-900">No students</h3>
                                    <p className="mt-1 text-sm text-gray-500">Get started by creating a new student.</p>
                                </div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="min-w-full divide-y divide-gray-200">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                    Roll No
                                                </th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                    Name
                                                </th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                    Email
                                                </th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                    Course
                                                </th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                    Year
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white divide-y divide-gray-200">
                                            {studentList.slice(0, 5).map((student) => (
                                                <tr key={student.id} className="hover:bg-gray-50 transition-colors">
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                                        {student.roll_no}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                        {student.firstname} {student.middlename} {student.lastname}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                        {student.email}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                        {student.course}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                        {student.year}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
