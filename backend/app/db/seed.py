from datetime import datetime
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.auth_utils import hash_password
from app.models.appointment import Appointment
from app.models.auth_user import AuthUser
from app.models.audit_log import AuditLog
from app.models.emergency_case import EmergencyCase
from app.models.invoice import Invoice
from app.models.lab_order import LabOrder
from app.models.patient import Patient
from app.models.prescription import Prescription
from app.models.user import User
from app.models.radiology_queue import RadiologyQueue
from app.models.inventory_item import InventoryItem
from app.models.ot_schedule import OTSchedule
from app.models.insurance_claim import InsuranceClaim


def seed_data(db: Session) -> None:
    account_specs = [
        {
            "full_name": "Super Admin",
            "email": "admin@medicore.local",
            "password": "admin123",
            "primary_role": "super_admin",
            "allowed_roles": "super_admin,admin,doctor,nurse,receptionist,pharmacist,lab_technician,radiology_technician,billing_staff,insurance_coordinator,inventory_manager,ot_manager,emergency_staff,hr_manager,analyst,auditor,security_officer,integration_admin",
        },
        {"full_name": "Role Admin", "email": "admin.role@medicore.local", "password": "adminrole123", "primary_role": "admin", "allowed_roles": "admin"},
        {"full_name": "Dr. Rajan Pillai", "email": "rajan@medicore.local", "password": "doctor123", "primary_role": "doctor", "allowed_roles": "doctor"},
        {"full_name": "Nurse Sunitha K", "email": "sunitha@medicore.local", "password": "nurse123", "primary_role": "nurse", "allowed_roles": "nurse"},
        {"full_name": "Reema Chandra", "email": "reema@medicore.local", "password": "reception123", "primary_role": "receptionist", "allowed_roles": "receptionist"},
        {"full_name": "Pharmacist User", "email": "pharmacist@medicore.local", "password": "pharmacy123", "primary_role": "pharmacist", "allowed_roles": "pharmacist"},
        {"full_name": "Lab Technician User", "email": "labtech@medicore.local", "password": "labtech123", "primary_role": "lab_technician", "allowed_roles": "lab_technician"},
        {"full_name": "Radiology Technician User", "email": "radiology@medicore.local", "password": "radiology123", "primary_role": "radiology_technician", "allowed_roles": "radiology_technician"},
        {"full_name": "Billing Staff User", "email": "billing@medicore.local", "password": "billing123", "primary_role": "billing_staff", "allowed_roles": "billing_staff"},
        {"full_name": "Insurance Coordinator User", "email": "insurance@medicore.local", "password": "insurance123", "primary_role": "insurance_coordinator", "allowed_roles": "insurance_coordinator"},
        {"full_name": "Inventory Manager User", "email": "inventory@medicore.local", "password": "inventory123", "primary_role": "inventory_manager", "allowed_roles": "inventory_manager"},
        {"full_name": "OT Manager User", "email": "otmanager@medicore.local", "password": "otmanager123", "primary_role": "ot_manager", "allowed_roles": "ot_manager"},
        {"full_name": "Emergency Staff User", "email": "er@medicore.local", "password": "emergency123", "primary_role": "emergency_staff", "allowed_roles": "emergency_staff"},
        {"full_name": "HR Manager User", "email": "hr@medicore.local", "password": "hr123", "primary_role": "hr_manager", "allowed_roles": "hr_manager"},
        {"full_name": "Analyst User", "email": "analyst@medicore.local", "password": "analyst123", "primary_role": "analyst", "allowed_roles": "analyst"},
        {"full_name": "Auditor User", "email": "auditor@medicore.local", "password": "auditor123", "primary_role": "auditor", "allowed_roles": "auditor"},
        {"full_name": "Security Officer User", "email": "security@medicore.local", "password": "security123", "primary_role": "security_officer", "allowed_roles": "security_officer"},
        {"full_name": "Integration Admin User", "email": "integration@medicore.local", "password": "integration123", "primary_role": "integration_admin", "allowed_roles": "integration_admin"},
        {"full_name": "Patient User", "email": "patient@medicore.local", "password": "patient123", "primary_role": "patient", "allowed_roles": "patient"},
    ]

    existing_auths = {u.email: u for u in db.scalars(select(AuthUser)).all()}
    for spec in account_specs:
        row = existing_auths.get(spec["email"])
        if row is None:
            row = AuthUser(
                full_name=spec["full_name"],
                email=spec["email"],
                password_hash=hash_password(spec["password"]),
                primary_role=spec["primary_role"],
                allowed_roles=spec["allowed_roles"],
                is_active=True,
            )
            db.add(row)
        else:
            row.full_name = spec["full_name"]
            row.password_hash = hash_password(spec["password"])
            row.primary_role = spec["primary_role"]
            row.allowed_roles = spec["allowed_roles"]
            row.is_active = True

    db.commit()

    # Granular seeding per table
    if not db.scalar(select(User.id).limit(1)):
        users = [
            User(full_name="Dr. Rajan Pillai", email="rajan@medicore.local", role="Doctor", department="Cardiology", is_active=True, mfa_enabled=True),
            User(full_name="Nurse Sunitha K", email="sunitha@medicore.local", role="Nurse", department="ICU", is_active=True, mfa_enabled=True),
            User(full_name="Reema Chandra", email="reema@medicore.local", role="Receptionist", department="Front Desk", is_active=True, mfa_enabled=False),
        ]
        db.add_all(users)

    if not db.scalar(select(Patient.id).limit(1)):
        patients = [
            Patient(patient_code="P-00482", full_name="Rahul Mehta", gender="Male", blood_group="A+", admission_type="Inpatient", department="Cardiology", assigned_doctor="Dr. Rajan", status="Admitted"),
            Patient(patient_code="P-00481", full_name="Priya Sharma", gender="Female", blood_group="B+", admission_type="Inpatient", department="Orthopedics", assigned_doctor="Dr. Anil", status="Admitted"),
            Patient(patient_code="P-00480", full_name="Anita Verma", gender="Female", blood_group="AB+", admission_type="Emergency", department="ICU", assigned_doctor="Dr. Mala", status="Critical"),
        ]
        db.add_all(patients)

    if not db.scalar(select(Appointment.id).limit(1)):
        appointments = [
            Appointment(patient_name="Rahul Mehta", doctor_name="Dr. Rajan", department="Cardiology", appointment_time=datetime(2026, 3, 13, 9, 0), appointment_type="Follow-up", status="Done"),
            Appointment(patient_name="Priya Sharma", doctor_name="Dr. Anil", department="Orthopedics", appointment_time=datetime(2026, 3, 13, 9, 30), appointment_type="Consult", status="Done"),
        ]
        db.add_all(appointments)

    if not db.scalar(select(LabOrder.id).limit(1)):
        lab_orders = [
            LabOrder(order_code="LAB-8824", patient_name="Anita Verma", test_name="Troponin I + CK-MB", ordered_by="Dr. Mala", status="Complete", result_flag="Critical"),
            LabOrder(order_code="LAB-8823", patient_name="Rahul Mehta", test_name="CBC + Lipid Panel", ordered_by="Dr. Rajan", status="Complete", result_flag="Abnormal"),
        ]
        db.add_all(lab_orders)

    if not db.scalar(select(RadiologyQueue.id).limit(1)):
        radiology_queue = [
            RadiologyQueue(patient_name="Anita Verma", scan_type="Echo", urgency="STAT", status="Scheduled", ordered_by="Dr. Mala"),
            RadiologyQueue(patient_name="Kavitha Nair", scan_type="Brain MRI", urgency="Urgent", status="Waiting", ordered_by="Dr. Anil"),
        ]
        db.add_all(radiology_queue)

    if not db.scalar(select(Prescription.id).limit(1)):
        prescriptions = [
            Prescription(rx_code="Rx-1044", patient_name="Rahul Mehta", drug_name="Atorvastatin 40mg", status="Dispensed"),
            Prescription(rx_code="Rx-1043", patient_name="Anita Verma", drug_name="Aspirin + Heparin", status="Processing"),
        ]
        db.add_all(prescriptions)

    if not db.scalar(select(Invoice.id).limit(1)):
        invoices = [
            Invoice(invoice_code="INV-2248", patient_name="Rahul Mehta", services="Consultation + Echo", amount=8400, status="Paid"),
            Invoice(invoice_code="INV-2247", patient_name="Priya Sharma", services="Surgery + 3d Stay", amount=48000, status="Insurance"),
        ]
        db.add_all(invoices)

    if not db.scalar(select(EmergencyCase.id).limit(1)):
        emergencies = [
            EmergencyCase(patient_name="Anita Verma", condition="STEMI", priority="P1 Critical", status="Active"),
            EmergencyCase(patient_name="Unknown Male ~40", condition="RTA Trauma", priority="P1 Critical", status="Active"),
        ]
        db.add_all(emergencies)

    if not db.scalar(select(InventoryItem.id).limit(1)):
        inventory_items = [
            InventoryItem(name="Surgical Gloves (L)", category="Consumables", stock_quantity=2400, min_stock=500, status="OK"),
            InventoryItem(name="IV Cannula 18G", category="Consumables", stock_quantity=180, min_stock=200, status="Low"),
            InventoryItem(name="ECG Machine", category="Equipment", stock_quantity=8, min_stock=2, status="OK"),
        ]
        db.add_all(inventory_items)

    if not db.scalar(select(OTSchedule.id).limit(1)):
        ot_schedules = [
            OTSchedule(ot_room="OT-1", patient_name="Priya Sharma", procedure_name="Total Knee Replacement", surgeon_name="Dr. Anil Gupta", start_time=datetime(2026, 3, 13, 8, 0), end_time=datetime(2026, 3, 13, 11, 30), status="Done"),
            OTSchedule(ot_room="OT-3", patient_name="Rajesh Verma", procedure_name="Appendectomy (Lap)", surgeon_name="Dr. Sanjay Roy", start_time=datetime(2026, 3, 13, 10, 0), end_time=datetime(2026, 3, 13, 12, 0), status="Active"),
        ]
        db.add_all(ot_schedules)

    if not db.scalar(select(InsuranceClaim.id).limit(1)):
        insurance_claims = [
            InsuranceClaim(claim_code="CLM-0441", patient_name="Priya Sharma", provider_name="Star Health", amount=48000, status="Submitted"),
            InsuranceClaim(claim_code="CLM-0440", patient_name="Kavitha Nair", provider_name="HDFC Ergo", amount=22500, status="Review"),
        ]
        db.add_all(insurance_claims)

    if not db.scalar(select(AuditLog.id).limit(1)):
        logs = [
            AuditLog(actor="Dr. Rajan Pillai", action="Viewed EMR P-00480", module="EMR", risk="Low", ip_address="192.168.1.42"),
            AuditLog(actor="Unknown", action="Failed login x3", module="Auth", risk="High", ip_address="203.88.44.12"),
        ]
        db.add_all(logs)

    db.commit()
