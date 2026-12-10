import axios from 'axios'
import { API_BASE_URL } from '../../../config'

export const fetchViewerMtesDetails = async (application, pageType = 'new') => {
  const viewerId = localStorage.getItem('userId')
  const approvedApplicationType = localStorage.getItem('approved_application_type')
  const approvedApplicantName = localStorage.getItem('approved_applicant_name')

  if (!viewerId || !approvedApplicationType || !approvedApplicantName) {
    return []
  }

  const res = await axios.post(`${API_BASE_URL}/api/viewer-mtes-data`, {
    viewer_account_id: viewerId,
    page_type: pageType,
    application_type: approvedApplicationType,
    applicant_name: approvedApplicantName
  })

  return Array.isArray(res.data) ? res.data : []
}