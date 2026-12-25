package main

import (
	"image"
	"image/color"
	"image/png"
	"math"
	"math/rand"
	"os"
)

// Draw the header on a low resolution grid for crisp pixel edges.
func landscape() {
	const w, h = 420, 112
	img := image.NewRGBA(image.Rect(0, 0, w, h))
	r := rand.New(rand.NewSource(15))
	paint := func(x, y, c int) { img.SetRGBA(x, y, color.RGBA{byte(c >> 16), byte(c >> 8), byte(c), 255}) }
	rect := func(x, y, a, b, c int) {
		for j := y; j < y+b; j++ {
			for i := x; i < x+a; i++ {
				paint(i, j, c)
			}
		}
	}
	for y := 0; y < h; y++ {
		for x := 0; x < w; x++ {
			d := math.Hypot(float64(x-305)*.49, float64(y-65))
			v := math.Max(0, 1-d/103)
			v = math.Floor(v*24) / 24
			img.SetRGBA(x, y, color.RGBA{byte(38 + 226*v), byte(21 + 65*v*v), byte(44 + 41*v), 255})
		}
	}
	for i := 0; i < 150; i++ {
		x, y := r.Intn(w), r.Intn(58)
		paint(x, y, 0xffada0)
		if i%18 == 0 {
			rect(x-1, y, 3, 1, 0xffaaa0)
			rect(x, y-1, 1, 3, 0xffaaa0)
			paint(x, y, 0xffefd6)
		}
	}
	for y := -18; y <= 18; y++ {
		a := int(math.Sqrt(340 - float64(y*y)))
		c := 0xffdfa1
		if y > 2 {
			c = 0xffbd80
		}
		if y > 10 {
			c = 0xff9a73
		}
		rect(305-a, 41+y, a*2+1, 1, c)
	}
	for i := 0; i < 30; i++ {
		x, y := r.Intn(240)+175, r.Intn(38)+14
		if x > 260 && x < 326 && y < 42 {
			continue
		}
		for j := 0; j < 6; j++ {
			rect(x+r.Intn(25), y+r.Intn(4), r.Intn(22)+2, 1, 0xd7495c)
		}
	}
	pine := func(x, y, size, c int) {
		rect(x, y-size, 1, size, c)
		for j := 2; j < size-1; j++ {
			a := int(float64(j)*.21) + r.Intn(3) - 1 - j%4/2
			rect(x-a, y-size+j, 2*a+1, 1, c)
			if j%3 == 0 {
				paint(x-a-1, y-size+j+1, c)
				paint(x+a+1, y-size+j+1, c)
			}
		}
	}
	for layer, c := range []int{0xba394f, 0x902946, 0x612040, 0x3c1832, 0x220f24, 0x120d19} {
		noise := 0.
		for x := 0; x < w; x++ {
			dx := float64(x - 306)
			noise = noise*.91 + r.Float64()*2.6 - 1.3
			y := int(63 + float64(layer*9) - math.Abs(dx)*.26 + math.Sin(dx*.048+float64(layer*4))*7 + noise)
			if layer < 4 && y > 82 {
				continue
			}
			rect(x, y, 1, h-y, c)
			if layer > 1 && r.Intn(4) == 0 {
				pine(x, y+2, 4+r.Intn(layer*layer/2+1), c)
			}
		}
		if layer == 3 {
			for y := 82; y < h; y++ {
				rect(0, y, w, 1, 0x842543)
				for j := 0; j < 22; j++ {
					rect(210+r.Intn(190), y, r.Intn(17), 1, 0x581d39)
				}
				for j := 0; j < 4; j++ {
					rect(295+r.Intn(22)-y%5, y, r.Intn(9), 1, []int{0xff926e, 0xe95559, 0xb73953}[r.Intn(3)])
				}
			}
		}
	}
	for _, x := range []int{192, 204, 224, 359, 374, 381, 392, 406, 415} {
		pine(x, 105, 30+r.Intn(26)+max(0, x-380), 0x120d19)
	}
	f, e := os.Create("dist/dusk.png")
	check(e)
	check(png.Encode(f, img))
	check(f.Close())
}
