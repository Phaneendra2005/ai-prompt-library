import json
import os
import redis
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
from .models import Prompt

redis_host = os.environ.get('REDIS_HOST', 'localhost')
try:
    r = redis.Redis(host=redis_host, port=6379, db=0, decode_responses=True)
except Exception:
    r = None

@csrf_exempt
@require_http_methods(["GET", "POST"])
def prompt_list_create(request):
    if request.method == "GET":
        prompts = Prompt.objects.all()
        data = []
        for p in prompts:
            data.append({
                "id": p.id,
                "title": p.title,
                "content": p.content,
                "complexity": p.complexity,
                "created_at": p.created_at.isoformat(),
            })
        return JsonResponse(data, safe=False)

    elif request.method == "POST":
        try:
            body = json.loads(request.body)
        except json.JSONDecodeError:
            return JsonResponse({"errors": {"__all__": "Invalid JSON."}}, status=400)
        
        errors = {}
        title = body.get("title", "")
        content = body.get("content", "")
        complexity = body.get("complexity", None)

        if not title or len(title) < 3 or len(title) > 255:
            errors["title"] = "Title is required and must be between 3 and 255 characters."
        
        if not content or len(content) < 20:
            errors["content"] = "Content is required and must be at least 20 characters."

        try:
            complexity = int(complexity)
            if complexity < 1 or complexity > 10:
                raise ValueError()
        except (ValueError, TypeError):
            errors["complexity"] = "Complexity must be an integer between 1 and 10."

        if errors:
            return JsonResponse({"errors": errors}, status=400)

        prompt = Prompt.objects.create(
            title=title,
            content=content,
            complexity=complexity
        )
        
        return JsonResponse({
            "id": prompt.id,
            "title": prompt.title,
            "content": prompt.content,
            "complexity": prompt.complexity,
            "created_at": prompt.created_at.isoformat(),
        }, status=201)

@csrf_exempt
@require_http_methods(["GET"])
def prompt_detail(request, prompt_id):
    try:
        prompt = Prompt.objects.get(id=prompt_id)
    except Prompt.DoesNotExist:
        return JsonResponse({"errors": {"__all__": "Not found."}}, status=404)
    
    view_count = 0
    if r is not None:
        try:
            key = f"prompt:{prompt.id}:views"
            view_count = r.incr(key)
        except redis.RedisError:
            pass

    return JsonResponse({
        "id": prompt.id,
        "title": prompt.title,
        "content": prompt.content,
        "complexity": prompt.complexity,
        "created_at": prompt.created_at.isoformat(),
        "view_count": view_count
    })
