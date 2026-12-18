import React, { useEffect, useState } from 'react';
import useAuth from '../../Hooks/useAuth';
import { useServices } from '../../Hooks/useServices';
import './Dashboard.css';

// Sample appointment, prothom bar dashboard khulle dekhabe
const sampleAppointments = [
    { name: 'Rahim Uddin', email: 'rahim@example.com', phone: '+8801711111111', country: 'Bangladesh', department: 'Order Ambulance', date: '2026-12-20T10:00', message: 'Need ambulance for my father', status: 'pending', createdAt: '2026-12-18T10:00:00.000Z' },
    { name: 'Fatema Akter', email: 'fatema@example.com', phone: '+8801822222222', country: 'Bangladesh', department: 'Nursing for Home', date: '2026-12-21T11:00', message: '', status: 'approved', createdAt: '2026-12-18T11:00:00.000Z' },
    { name: 'Karim Hasan', email: 'karim@example.com', phone: '+8801933333333', country: 'Bangladesh', department: 'Medicine Supply', date: '2026-12-22T12:00', message: 'Monthly medicine delivery', status: 'pending', createdAt: '2026-12-18T12:00:00.000Z' }
];

const Dashboard = () => {
    const { user, isAdmin } = useAuth();
    const [services, setServices] = useServices();
    const [appointments, setAppointments] = useState([]);
    const [serviceForm, setServiceForm] = useState({ title: '', info: '', service_image: '' });
    const [editID, setEditID] = useState(null);

    // Appointment load, na thakle sample diye suru
    useEffect(() => {
        let saved = JSON.parse(localStorage.getItem('hhcAppointments') || 'null');
        if (!saved) {
            saved = sampleAppointments;
            localStorage.setItem('hhcAppointments', JSON.stringify(saved));
        }
        setAppointments(saved);
    }, []);

    if (!isAdmin) {
        return (
            <section className="p-5">
                <div className="container text-center">
                    <h2 className="section-title">Dashboard</h2>
                    <p className="text-danger">You are not authorized. Only admin can see this page.</p>
                </div>
            </section>
        );
    }

    const saveAppointments = (data) => {
        setAppointments(data);
        localStorage.setItem('hhcAppointments', JSON.stringify(data));
    }

    // Appointment approve / cancel / delete
    const updateStatus = (index, status) => {
        const data = [...appointments];
        data[index].status = status;
        saveAppointments(data);
    }
    const deleteAppointment = (index) => {
        saveAppointments(appointments.filter((appointment, i) => i !== index));
    }

    // Service add / update / delete, Services page eo dekhabe
    const saveServices = (data) => {
        setServices(data);
        localStorage.setItem('hhcServices', JSON.stringify(data));
    }
    const handleService = e => {
        e.preventDefault();
        if (!serviceForm.title.trim()) return;
        if (editID) {
            saveServices(services.map(service => service._id === editID ? { ...service, ...serviceForm } : service));
        } else {
            const newID = services.length ? Math.max(...services.map(service => service._id)) + 1 : 1;
            saveServices([...services, { _id: newID, description: [], ...serviceForm, service_image: serviceForm.service_image || '/images/service-nursing.jpg' }]);
        }
        setServiceForm({ title: '', info: '', service_image: '' });
        setEditID(null);
    }
    const editService = (service) => {
        setEditID(service._id);
        setServiceForm({ title: service.title, info: service.info, service_image: service.service_image });
    }
    const deleteService = (id) => {
        saveServices(services.filter(service => service._id !== id));
    }

    const statusColor = { pending: 'bg-warning text-dark', approved: 'bg-success', cancelled: 'bg-danger' };

    return (
        <section className="dashboard-section p-5">
            <div className="container">
                <h2 className="section-title lh-1 fs-1 pb-3 fw-normal text-center">Admin <b>Dashboard</b></h2>
                <p className="text-center text-muted">Welcome, {user?.displayName || user?.email}</p>

                {/* Stats Card */}
                <div className="row row-cols-2 row-cols-md-4 g-3 pb-4">
                    <div className="col"><div className="card text-center p-3 h-100">
                        <i className='bx bx-calendar bx-lg'></i>
                        <h3>{appointments.length}</h3><p className="mb-0">Total Appointments</p>
                    </div></div>
                    <div className="col"><div className="card text-center p-3 h-100">
                        <i className='bx bx-time bx-lg'></i>
                        <h3>{appointments.filter(a => a.status === 'pending').length}</h3><p className="mb-0">Pending</p>
                    </div></div>
                    <div className="col"><div className="card text-center p-3 h-100">
                        <i className='bx bx-check-circle bx-lg'></i>
                        <h3>{appointments.filter(a => a.status === 'approved').length}</h3><p className="mb-0">Approved</p>
                    </div></div>
                    <div className="col"><div className="card text-center p-3 h-100">
                        <i className='bx bx-plus-medical bx-lg'></i>
                        <h3>{services.length}</h3><p className="mb-0">Services</p>
                    </div></div>
                </div>

                {/* All Appointments */}
                <h3 className="pb-3">All Appointments</h3>
                <div className="table-responsive pb-5">
                    <table className="table table-bordered bg-white">
                        <thead>
                            <tr><th>Name</th><th>Contact</th><th>Service</th><th>Date</th><th>Status</th><th>Action</th></tr>
                        </thead>
                        <tbody>
                            {appointments.map((appointment, index) =>
                                <tr key={index}>
                                    <td>{appointment.name}<br /><small className="text-muted">{appointment.country}</small></td>
                                    <td>{appointment.email}<br />{appointment.phone}</td>
                                    <td>{appointment.department}{appointment.message && <><br /><small className="text-muted">{appointment.message}</small></>}</td>
                                    <td>{new Date(appointment.date).toLocaleString()}</td>
                                    <td><span className={`badge ${statusColor[appointment.status] || 'bg-secondary'}`}>{appointment.status}</span></td>
                                    <td>
                                        <div className="d-flex flex-column flex-md-row gap-1">
                                            <button className="btn btn-sm btn-success" onClick={() => updateStatus(index, 'approved')}>Approve</button>
                                            <button className="btn btn-sm btn-warning" onClick={() => updateStatus(index, 'cancelled')}>Cancel</button>
                                            <button className="btn btn-sm btn-danger" onClick={() => deleteAppointment(index)}>Delete</button>
                                        </div>
                                    </td>
                                </tr>)}
                            {!appointments.length && <tr><td colSpan="6" className="text-center">No appointment yet</td></tr>}
                        </tbody>
                    </table>
                </div>

                {/* Manage Services */}
                <h3 className="pb-3">Manage Services</h3>
                <form onSubmit={handleService} className="row g-3 pb-4">
                    <div className="col-12 col-md-4">
                        <label htmlFor="serviceTitle" className="form-label">Service Title</label>
                        <input id="serviceTitle" className="form-control" placeholder="Service Title" required
                            value={serviceForm.title} onChange={e => setServiceForm({ ...serviceForm, title: e.target.value })} />
                    </div>
                    <div className="col-12 col-md-4">
                        <label htmlFor="serviceInfo" className="form-label">Service Info</label>
                        <input id="serviceInfo" className="form-control" placeholder="Service Info"
                            value={serviceForm.info} onChange={e => setServiceForm({ ...serviceForm, info: e.target.value })} />
                    </div>
                    <div className="col-12 col-md-4">
                        <label htmlFor="serviceImage" className="form-label">Image Link</label>
                        <input id="serviceImage" className="form-control" placeholder="Image Link (Optional)"
                            value={serviceForm.service_image} onChange={e => setServiceForm({ ...serviceForm, service_image: e.target.value })} />
                    </div>
                    <div className="col-12">
                        <button type="submit" className="btn btn-primary">{editID ? 'Update Service' : 'Add Service'}</button>
                        {editID && <button type="button" className="btn btn-secondary ms-2"
                            onClick={() => { setEditID(null); setServiceForm({ title: '', info: '', service_image: '' }); }}>Cancel Edit</button>}
                    </div>
                </form>
                <div className="row row-cols-1 row-cols-md-3 g-4">
                    {services.map(service =>
                        <div className="col" key={service._id}>
                            <div className="card h-100">
                                <img loading="lazy" src={service.service_image} className="card-img-top img-fluid" alt={service.title} />
                                <div className="card-body">
                                    <h5 className="card-title">{service.title}</h5>
                                    <p className="card-text fs-6">{service.info}</p>
                                </div>
                                <div className="card-footer bg-white d-flex gap-2">
                                    <button className="btn btn-sm btn-warning" onClick={() => editService(service)}>Update</button>
                                    <button className="btn btn-sm btn-danger" onClick={() => deleteService(service._id)}>Delete</button>
                                </div>
                            </div>
                        </div>)}
                </div>
            </div>
        </section>
    );
};

export default Dashboard;
