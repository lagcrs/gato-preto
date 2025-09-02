import { Request, Response } from 'express'
import { AppointmentsService } from '@/modules/appointments/services'

export class NewAppointments {
	// o tipo da propriedade é a classe AppointmentsService
	private appointmentsService: AppointmentsService

	constructor(){
		// fazendo dessa forma, automaticamente criará uma instância da classe AppointmentsService quando ter uma instancia do NewAppointments
		this.appointmentsService = new AppointmentsService()
	}

	public create(req: Request, res: Response): Promise<Response> {
		try {
			const data = req.data
			const appointment = await this.appointmentsService.create(data)
		} catch (error) {
			
		}
	}
}