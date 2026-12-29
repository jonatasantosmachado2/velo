import { Page, expect } from '@playwright/test'

type OrderStatus = 'APROVADO' | 'REPROVADO' | 'EM_ANALISE'

export class OrderLockupPage {
    private static readonly STATUS_BADGE: Record<
        OrderStatus,
        {
            label: string
            backgroundClass: string
            textClass: string
            iconClass: string
        }
    > = {
            APROVADO: {
                label: 'APROVADO',
                backgroundClass: 'bg-green-100',
                textClass: 'text-green-700',
                iconClass: 'lucide-circle-check-big',
            },
            REPROVADO: {
                label: 'REPROVADO',
                backgroundClass: 'bg-red-100',
                textClass: 'text-red-700',
                iconClass: 'lucide-circle-x',
            },
            EM_ANALISE: {
                label: 'EM_ANALISE',
                backgroundClass: 'bg-amber-100',
                textClass: 'text-amber-700',
                iconClass: 'lucide-clock',
            },
        }

    constructor(private page: Page) { }

    async searchOrder(code: string) {
        await this.page.getByRole('textbox', { name: 'Número do Pedido' }).fill(code)
        await this.page.getByRole('button', { name: 'Buscar Pedido' }).click()
    }

    async validateStatusBadge(status: OrderStatus) {
        const expected = OrderLockupPage.STATUS_BADGE[status]
        const badge = this.page.getByRole('status')

        await expect(badge).toBeVisible()
        await expect(badge).toContainText(expected.label)
        await expect(badge).toContainClass(
            `${expected.backgroundClass} ${expected.textClass}`,
        )
        await expect(badge.locator('svg')).toContainClass(expected.iconClass)
    }

    async validateOrderDetails(order: any) {
        await expect(this.page.getByTestId(`order-result-${order.number}`)).toMatchAriaSnapshot(`
      - img
      - paragraph: Pedido
      - paragraph: ${order.number}
      - status:
        - img
        - text: ${order.status}
      - img "Velô Sprint"
      - paragraph: Modelo
      - paragraph: Velô Sprint
      - paragraph: Cor
      - paragraph: ${order.color}
      - paragraph: Interior
      - paragraph: cream
      - paragraph: Rodas
      - paragraph: ${order.wheels}
      - heading "Dados do Cliente" [level=4]
      - paragraph: Nome
      - paragraph: ${order.customer.name}
      - paragraph: Email
      - paragraph: ${order.customer.email}
      - paragraph: Loja de Retirada
      - paragraph
      - paragraph: Data do Pedido
      - paragraph: /\\d+\\/\\d+\\/\\d+/
      - heading "Pagamento" [level=4]
      - paragraph: ${order.payment}
      - paragraph: /R\\$ \\d+\\.\\d+,\\d+/

            `)

    }

    async validateOrderNotFound() {
        await expect (this.page.locator('#root')).toMatchAriaSnapshot(`
            - img
            - heading "Pedido não encontrado" [level=3]
            - paragraph: Verifique o número do pedido e tente novamente
            `)
    }

}

