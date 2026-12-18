import React, { useState } from 'react';
import { useServices } from '../../Hooks/useServices';
import useAuth from '../../Hooks/useAuth';

// Country list for dropdown
const countries = [
    { name: 'Bangladesh', code: '+880' },
    { name: 'India', code: '+91' },
    { name: 'Pakistan', code: '+92' },
    { name: 'Nepal', code: '+977' },
    { name: 'Sri Lanka', code: '+94' },
    { name: 'United Arab Emirates', code: '+971' },
    { name: 'Saudi Arabia', code: '+966' },
    { name: 'Qatar', code: '+974' },
    { name: 'Kuwait', code: '+965' },
    { name: 'Malaysia', code: '+60' },
    { name: 'Singapore', code: '+65' },
    { name: 'United Kingdom', code: '+44' },
    { name: 'United States', code: '+1' },
    { name: 'Canada', code: '+1' },
    { name: 'Australia', code: '+61' },
    { name: 'Others', code: '' }
];

const Appointment = () => {
    const { user } = useAuth();
    const [services] = useServices();
    const [formData, setFormData] = useState({
        name: user?.displayName || '',
        email: user?.email || '',
        phone: '',
        country: 'Bangladesh',
        department: '',
        date: '',
        message: ''
    });
    const [errors, setErrors] = useState({});
    const [successAppointment, setSuccessAppointment] = useState(null);

    const handleInput = e => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setErrors({ ...errors, [e.target.name]: '' });
    }

    // Form check kore appointment save hobe
    const handleAppointment = e => {
        e.preventDefault();
        const newErrors = {};
        if (formData.name.trim().length < 4) newErrors.name = 'Please enter at least 4 chars';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Please enter a valid email';
        if (!/^[0-9+\-\s]{7,15}$/.test(formData.phone)) newErrors.phone = 'Please enter a valid phone number';
        if (!formData.country) newErrors.country = 'Please select your country';
        if (!formData.department) newErrors.department = 'Please select a service';
        if (!formData.date) newErrors.date = 'Please select appointment date and time';
        else if (new Date(formData.date) < new Date()) newErrors.date = 'Please select a future date and time';
        setErrors(newErrors);
        if (Object.keys(newErrors).length) return;

        const countryCode = countries.find(country => country.name === formData.country)?.code || '';
        const appointment = {
            ...formData,
            phone: countryCode && !formData.phone.startsWith('+') ? countryCode + formData.phone : formData.phone,
            status: 'pending',
            createdAt: new Date().toISOString()
        };
        const saved = JSON.parse(localStorage.getItem('hhcAppointments') || '[]');
        saved.push(appointment);
        localStorage.setItem('hhcAppointments', JSON.stringify(saved));
        setSuccessAppointment(appointment);
        setFormData({ name: '', email: '', phone: '', country: 'Bangladesh', department: '', date: '', message: '' });
    }

    // Ajker date theke age select kora jabe na
    const today = new Date();
    today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
    const minDate = today.toISOString().slice(0, 16);

    return (
        <>
            <section className="appointment-section p-5">
                <div className="container">
                    <h2 className="section-title lh-1 fs-1 pb-3 fw-normal text-center">Make an <b>Appointment</b> To Get Service</h2>
                    {/* Appointment success popup */}
                    {successAppointment &&
                        <div className="modal fade show d-block" tabIndex="-1" role="dialog"
                            style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
                            onClick={() => setSuccessAppointment(null)}>
                            <div className="modal-dialog modal-dialog-centered" onClick={e => e.stopPropagation()}>
                                <div className="modal-content text-center p-4">
                                    <i className="bx bxs-check-circle text-success" style={{ fontSize: '64px' }}></i>
                                    <h3 className="mt-3">Appointment Successful!</h3>
                                    <p>Thank you, <b>{successAppointment.name}</b>. Your appointment request for
                                        <b> {successAppointment.department}</b> on
                                        <b> {new Date(successAppointment.date).toLocaleString()}</b> has been received.
                                        We will contact you soon to confirm.</p>
                                    <button type="button" className="btn btn-success btn-lg mx-auto px-5"
                                        onClick={() => setSuccessAppointment(null)}>OK</button>
                                </div>
                            </div>
                        </div>}
                    <form onSubmit={handleAppointment} noValidate>
                        <div className="row">
                            <div className="col-12 col-md-4 form-group">
                                <label htmlFor="name" className="form-label">Your Name</label>
                                <input type="text" name="name" className="form-control" id="name" placeholder="Your Name"
                                    value={formData.name} onChange={handleInput} required />
                                {errors.name && <div className="text-danger fs-6">{errors.name}</div>}
                            </div>
                            <div className="col-12 col-md-4 form-group mt-3 mt-md-0">
                                <label htmlFor="email" className="form-label">Your Email</label>
                                <input type="email" className="form-control" name="email" id="email" placeholder="Your Email"
                                    value={formData.email} onChange={handleInput} required />
                                {errors.email && <div className="text-danger fs-6">{errors.email}</div>}
                            </div>
                            <div className="col-12 col-md-4 form-group mt-3 mt-md-0">
                                <label htmlFor="phone" className="form-label">Your Phone</label>
                                <input type="tel" className="form-control" name="phone" id="phone" placeholder="01XXXXXXXXX"
                                    value={formData.phone} onChange={handleInput} required />
                                {errors.phone && <div className="text-danger fs-6">{errors.phone}</div>}
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-12 col-md-4 form-group mt-3">
                                <label htmlFor="country" className="form-label">Country</label>
                                <select name="country" id="country" className="form-select"
                                    value={formData.country} onChange={handleInput} required>
                                    {countries.map(country =>
                                        <option key={country.name} value={country.name}>
                                            {country.name} {country.code && `(${country.code})`}
                                        </option>)}
                                </select>
                                {errors.country && <div className="text-danger fs-6">{errors.country}</div>}
                            </div>
                            <div className="col-12 col-md-4 form-group mt-3">
                                <label htmlFor="date" className="form-label">Appointment Date</label>
                                <input type="datetime-local" name="date" className="form-control" id="date"
                                    value={formData.date} onChange={handleInput} min={minDate} required />
                                {errors.date && <div className="text-danger fs-6">{errors.date}</div>}
                            </div>
                            <div className="col-12 col-md-4 form-group mt-3">
                                <label htmlFor="department" className="form-label">Select Services</label>
                                <select name="department" id="department" className="form-select"
                                    value={formData.department} onChange={handleInput} required>
                                    <option value="">Select Services</option>
                                    {services.map(service =>
                                        <option key={service._id} value={service.title}>{service.title}</option>)}
                                    <option value="Others">Others</option>
                                </select>
                                {errors.department && <div className="text-danger fs-6">{errors.department}</div>}
                            </div>
                        </div>

                        <div className="form-group mt-3">
                            <label htmlFor="message" className="form-label">Message (Optional)</label>
                            <textarea className="form-control" name="message" id="message" rows="5" placeholder="Message (Optional)"
                                value={formData.message} onChange={handleInput}></textarea>
                        </div>
                        <button className="mt-3 d-block mx-auto btn btn-lg btn-outline-secondary" type="submit">Request Service</button>
                    </form>

                    <div className="row mt-4">
                        <div className="col">
                            <div className="mx-auto fs-6">
                                <p><strong>What do you need ?</strong></p>

                                <ul>
                                    <li>Internet access.</li>
                                    <li>Smart Phone or Computer.</li>
                                    <li>For WhatsApp : For Android Smart Phones: Install WhatsApp from Google play store. For iPhone install WhatsApp from Apple App Store. A WhatsApp number will be given after the appointment is confirmed.</li>
                                </ul>

                                <p><strong>Easy Steps to do a Tele/Video Consultation from Anywhere</strong></p>

                                <ul>
                                    <li>For telemedicine appointment you can call 10666 or 02 22 22 62 466</li>
                                    <li>After the initial appointment slot booking, you will need to pay in following ways:</li>
                                </ul>

                                <p>- By bKash mentioning his/her patient ID to 01914001264 (UHL Billing bKash Number)</p>

                                <p>- By credit card, debit card, mobile banking, internet banking from payment.uhlbd.com</p>

                                <ul>
                                    <li>Need to call to verify the payment. Unless payment is made 5-6 hours before telemedicine appointment time, appointment will not be confirmed</li>
                                    <li>Patient can send his/her Investigations prior to TM for doctor assessment to appointment@uhlbd.com</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                </div>
            </section>
        </>
    );
};

export default Appointment;