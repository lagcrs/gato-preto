// camada intermediária entre a regra de negócio e o banco de dados
// O Repository é responsável por acessar os dados

import type { CreateAppointmentsDTO } from '../dtos'
import { Appointment } from '../entities/appointment.entity'

export class AppointmentsRepository {
	// o padrão é private + métodos públicos.
	// encapsulamento
	private appointments: Appointment[] = []

	public async create(data: CreateAppointmentsDTO): Promise<Appointment>{
		const appointment = new Appointment()

		appointment.id = crypto.randomUUID()
		appointment.pacientId = data.pacientId
		appointment.tutorId = data.pacientId
		appointment.doctorId = data.doctorId
		appointment.reason = data.reason
		appointment.type = data.type
		appointment.date = data.date
		appointment.status = data.status

		appointment.createdAt = new Date()
		appointment.updatedAt = new Date()

		this.appointments.push(appointment)

		return appointment
	}

	public async findAll(): Promise<Appointment[]>{
		return this.appointments
	}

	public async findById(id: string): Promise<Appointment | undefined> {
		return this.appointments.find(appointment => appointment.id === id)
	}

	// TODO: update

	public async delete(id: string): Promise<void>{
		this.appointments.filter(appointment => appointment.id !== id)
	}
}