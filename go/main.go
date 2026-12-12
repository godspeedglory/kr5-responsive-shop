package main

import (
	"fmt"
	"syscall/js"
)

func main() {
	product := "Плюшевый миньон"
	price := 1000.0
	quantity := 2
	promoCode := "BANANA10"

	total := price * float64(quantity)
	discount := 0.0

	if promoCode == "BANANA10" {
		discount = total * 0.10
	}

	finalTotal := total - discount

	console := js.Global().Get("console")

	console.Call("log", "[Go] Mini Shop initialized")
	console.Call("log", "[Go] Товар: "+product)
	console.Call("log", fmt.Sprintf("[Go] Количество: %d", quantity))
	console.Call("log", fmt.Sprintf("[Go] Стоимость заказа: %.2f руб.", total))
	console.Call("log", "[Go] Промокод: "+promoCode)
	console.Call("log", fmt.Sprintf("[Go] Скидка: %.2f руб.", discount))
	console.Call("log", fmt.Sprintf("[Go] Итого к оплате: %.2f руб.", finalTotal))
	console.Call("log", "[Go] Расчёт успешно выполнен")
}