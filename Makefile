.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1537 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1537 demo
grafico:
	./bin/ara1537 grafico > assets/grafico.svg
serve:
	./bin/ara1537 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1537 grafico > /tmp/ara1537-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1537-grafico-check.svg
	./bin/ara1537 demo > /dev/null
	./bin/ara1537 analyze exemplo/input.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
