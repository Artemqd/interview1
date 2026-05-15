import Page from './page.js'

class FormPage extends Page {

    get firstNameInput () {
        return $('#firstname')
    }

    get lastNameInput () {
        return $('#surname')
    }

    get ageInput () {
        return $('#age')
    }

    get countrySelect () {
        return $('#country')
    }

    get notesTextarea () {
        return $('#notes')
    }

    get submitButton () {
        return $('input[type="submit"]')
    }

    async open () {
        await browser.url('https://testpages.eviltester.com/apps/client-server-form-validation/')
    }

    async fillForm(userData) {
        await this.firstNameInput.setValue(userData.firstName)
        await this.lastNameInput.setValue(userData.lastName)
        await this.ageInput.setValue(userData.age)

        await this.countrySelect.selectByVisibleText(userData.country)

        await this.notesTextarea.setValue(userData.notes)
    }

    async submitForm() {
        await this.submitButton.click()
    }
}

export default new FormPage()