import React from 'react';

export default function Help() {
    return (
        <div className="help-page">
            <div className="container-fluid">
                {/* Header */}
                <div className="mb-4">
                    <h1 className="h3 mb-2">
                        <i className="bi bi-question-circle me-2"></i>
                        Help & Support
                    </h1>
                    <p className="text-muted">Find answers to common questions and get assistance</p>
                </div>

                {/* Quick Actions */}
                <div className="row g-3 mb-4">
                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm h-100">
                            <div className="card-body text-center p-4">
                                <div className="mb-3">
                                    <i className="bi bi-envelope-fill text-primary" style={{ fontSize: '2.5rem' }}></i>
                                </div>
                                <h5 className="card-title">Contact Support</h5>
                                <p className="card-text text-muted small">
                                    Need help? Reach out to your administrator for assistance.
                                </p>
                                <a href="mailto:admin@company.com" className="btn btn-primary btn-sm">
                                    <i className="bi bi-envelope me-1"></i>
                                    Email Admin
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm h-100">
                            <div className="card-body text-center p-4">
                                <div className="mb-3">
                                    <i className="bi bi-book-fill text-success" style={{ fontSize: '2.5rem' }}></i>
                                </div>
                                <h5 className="card-title">User Guide</h5>
                                <p className="card-text text-muted small">
                                    Learn how to use the employee management system effectively.
                                </p>
                                <button className="btn btn-success btn-sm" disabled>
                                    <i className="bi bi-book me-1"></i>
                                    View Guide
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm h-100">
                            <div className="card-body text-center p-4">
                                <div className="mb-3">
                                    <i className="bi bi-chat-dots-fill text-info" style={{ fontSize: '2.5rem' }}></i>
                                </div>
                                <h5 className="card-title">FAQs</h5>
                                <p className="card-text text-muted small">
                                    Browse frequently asked questions for quick answers.
                                </p>
                                <a href="#faqs" className="btn btn-info btn-sm">
                                    <i className="bi bi-arrow-down me-1"></i>
                                    View FAQs
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* FAQ Section */}
                <div className="card border-0 shadow-sm" id="faqs">
                    <div className="card-header bg-white border-bottom">
                        <h4 className="mb-0">
                            <i className="bi bi-patch-question me-2"></i>
                            Frequently Asked Questions
                        </h4>
                    </div>
                    <div className="card-body">
                        <div className="accordion" id="faqAccordion">
                            {/* FAQ 1 */}
                            <div className="accordion-item border-0 mb-2">
                                <h2 className="accordion-header">
                                    <button
                                        className="accordion-button collapsed"
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target="#faq1"
                                    >
                                        <i className="bi bi-calendar-check me-2"></i>
                                        How do I request time off?
                                    </button>
                                </h2>
                                <div id="faq1" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                                    <div className="accordion-body">
                                        <p>To request time off:</p>
                                        <ol>
                                            <li>Navigate to <strong>Time-Off Request</strong> from the sidebar</li>
                                            <li>Click the <strong>Request Day Off</strong> button</li>
                                            <li>Fill in the required information (title, dates, description)</li>
                                            <li>Select the type of leave (vacation, sick, personal, etc.)</li>
                                            <li>Click <strong>Submit Request</strong></li>
                                        </ol>
                                        <p className="mb-0">Your request will be sent to your administrator for approval.</p>
                                    </div>
                                </div>
                            </div>

                            {/* FAQ 2 */}
                            <div className="accordion-item border-0 mb-2">
                                <h2 className="accordion-header">
                                    <button
                                        className="accordion-button collapsed"
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target="#faq2"
                                    >
                                        <i className="bi bi-cart-check me-2"></i>
                                        How do I submit a purchase request?
                                    </button>
                                </h2>
                                <div id="faq2" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                                    <div className="accordion-body">
                                        <p>To submit a purchase request:</p>
                                        <ol>
                                            <li>Go to <strong>Purchase Request</strong> from the sidebar</li>
                                            <li>Click <strong>Add New Purchase Request</strong></li>
                                            <li>Enter item details (name, description, amount)</li>
                                            <li>Select category and priority level</li>
                                            <li>Set the date needed</li>
                                            <li>Click <strong>Submit Request</strong></li>
                                        </ol>
                                        <p className="mb-0">Your administrator will review and approve the request.</p>
                                    </div>
                                </div>
                            </div>

                            {/* FAQ 3 */}
                            <div className="accordion-item border-0 mb-2">
                                <h2 className="accordion-header">
                                    <button
                                        className="accordion-button collapsed"
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target="#faq3"
                                    >
                                        <i className="bi bi-folder-check me-2"></i>
                                        How can I view my submitted requests?
                                    </button>
                                </h2>
                                <div id="faq3" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                                    <div className="accordion-body">
                                        <p>To view all your requests:</p>
                                        <ol>
                                            <li>Click on <strong>My Requests</strong> in the sidebar</li>
                                            <li>You'll see all your time-off and purchase requests</li>
                                            <li>Use the filter tabs to view specific request types</li>
                                            <li>Check the status badge to see if requests are pending, approved, or rejected</li>
                                        </ol>
                                        <p className="mb-0">You can also delete pending requests if needed.</p>
                                    </div>
                                </div>
                            </div>

                            {/* FAQ 4 */}
                            <div className="accordion-item border-0 mb-2">
                                <h2 className="accordion-header">
                                    <button
                                        className="accordion-button collapsed"
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target="#faq4"
                                    >
                                        <i className="bi bi-key me-2"></i>
                                        I forgot my password. What should I do?
                                    </button>
                                </h2>
                                <div id="faq4" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                                    <div className="accordion-body">
                                        <p>If you've forgotten your password:</p>
                                        <ol>
                                            <li>Contact your administrator via email or phone</li>
                                            <li>Request a password reset</li>
                                            <li>Your administrator will send you a temporary password</li>
                                            <li>Log in with the temporary password</li>
                                            <li>You'll be prompted to change your password immediately</li>
                                        </ol>
                                        <p className="mb-0 text-warning">
                                            <i className="bi bi-exclamation-triangle me-1"></i>
                                            For security reasons, only administrators can reset passwords.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* FAQ 5 */}
                            <div className="accordion-item border-0 mb-2">
                                <h2 className="accordion-header">
                                    <button
                                        className="accordion-button collapsed"
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target="#faq5"
                                    >
                                        <i className="bi bi-gear me-2"></i>
                                        How do I update my profile information?
                                    </button>
                                </h2>
                                <div id="faq5" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                                    <div className="accordion-body">
                                        <p>To update your profile:</p>
                                        <ol>
                                            <li>Click on your name in the top navigation bar</li>
                                            <li>Select <strong>Profile</strong> from the dropdown</li>
                                            <li>Update your information as needed</li>
                                            <li>Click <strong>Save Changes</strong></li>
                                        </ol>
                                        <p className="mb-0">Some information may require administrator approval to change.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Information */}
                <div className="card border-0 shadow-sm mt-4">
                    <div className="card-body p-4">
                        <h5 className="card-title mb-3">
                            <i className="bi bi-headset me-2"></i>
                            Still Need Help?
                        </h5>
                        <p className="text-muted mb-3">
                            If you couldn't find the answer to your question, please don't hesitate to contact your administrator.
                        </p>
                        <div className="row">
                            <div className="col-md-6">
                                <div className="d-flex align-items-center mb-2">
                                    <i className="bi bi-envelope-fill text-primary me-2"></i>
                                    <span><strong>Email:</strong> admin@company.com</span>
                                </div>
                            </div>
                            <div className="col-md-6">
                                <div className="d-flex align-items-center mb-2">
                                    <i className="bi bi-clock-fill text-success me-2"></i>
                                    <span><strong>Support Hours:</strong> Mon-Fri, 9:00 AM - 5:00 PM</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
