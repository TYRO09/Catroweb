import { Controller } from '@hotwired/stimulus'
import { SnackbarDuration, showSnackbar } from '../../Layout/Snackbar'

/**
 * "Steal Project" button (Introduction Task learning exercise).
 *
 * data-controller="project--steal"
 * data-action="click->project--steal#steal"
 */
export default class extends Controller {
  static values = {
    url: String,
  }

  async steal() {
    const { transConfirmTitle, transConfirmText, transSuccess, transError } = this.element.dataset

    const { default: Swal } = await import('sweetalert2')
    const result = await Swal.fire({
      title: transConfirmTitle,
      text: transConfirmText,
      icon: 'warning',
      showCancelButton: true,
      customClass: {
        confirmButton: 'btn btn-danger',
        cancelButton: 'btn btn-outline-primary',
      },
      buttonsStyling: false,
      confirmButtonText: 'Steal it!',
    })
    if (!result.isConfirmed) {
      return
    }

    this.element.disabled = true
    try {
      const response = await fetch(this.urlValue, {
        method: 'POST',
        credentials: 'same-origin',
        headers: { Accept: 'application/json' },
      })
      if (!response.ok) {
        // Show the server's reason (e.g. "You already own this project", or a 403 account-state message).
        const body = await response.json().catch(() => ({}))
        throw new Error(body.error || transError)
      }
      showSnackbar('#share-snackbar', transSuccess)
      // Reload so the page shows the new owner; the button then disappears.
      setTimeout(() => window.location.reload(), 1500)
    } catch (error) {
      console.error(error)
      this.element.disabled = false
      showSnackbar('#share-snackbar', error.message || transError, SnackbarDuration.error)
    }
  }
}
