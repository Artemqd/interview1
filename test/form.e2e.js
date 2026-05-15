import formPage from './form.page.js'

describe('Client Server Form Validation', () => {

    it('should fill and submit form successfully', async () => {

        const userData = {
            firstName: 'Artem',
            lastName: 'Morozasd123',
            age: '19',
            country: 'Ukraine',
            notes: 'QA Automation Test'
        }

        await formPage.open()

        await formPage.fillForm(userData)

        await formPage.submitForm()

        const url = await browser.getUrl()

        expect(url).toContain('/submit')
    })
})