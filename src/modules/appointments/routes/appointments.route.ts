import { Router } from 'express'
import { AppointmentsController } from '@/modules/appointments/controllers'

const appointmentsRoutes = Router()
const appointmentsController = new AppointmentsController()

appointmentsController.post('/v1/appointments', appointmentsController.create(req, res))