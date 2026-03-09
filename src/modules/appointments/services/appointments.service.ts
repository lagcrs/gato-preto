import type { CreateAppointmentsDTO } from '../dtos'
import { AppointmentsRepository } from '../repositories/appointments.repository'

// fica entre o Controller e o Repository

export class AppointmentsService {
	private appointmentRepository: AppointmentsRepository

	constructor(){
		this.appointmentRepository = new AppointmentsRepository()
	}
	// o parametro aqui é o DTO
	public create(data: CreateAppointmentsDTO){
		return this.appointmentRepository.create(data)
	}
}