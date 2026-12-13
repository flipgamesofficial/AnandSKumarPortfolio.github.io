using UnityEngine;
using UnityEngine.EventSystems;
using Image = UnityEngine.UI.Image;

public class Component_ID : MonoBehaviour,IBeginDragHandler,IDragHandler,IEndDragHandler
{
    public bool spawned;
    public bool instantiated;
    public bool isRigidBodyNeeded;
    public Transform parentAfterDrag;
    private Vector3 _originalPosition, _originalScale;
    public int instanceAmount; 
    public Rigidbody2D rigidBody;
    public Vector2 slotScale,assembleScale;
    public GameObject objectParent,wheelObj;
    public Image icon;
    public float weight;
    public enum ObjectType
    {
        Component,
        WheelLeft,
        WheelRight,
        Body,
        Container,
        BaseBody
    }
    public ObjectType objectType;
    public Vector2 pivot;
    private Vector2 _defaultPivot;
    
    private void Start()
    {
        _defaultPivot = new Vector2(0.5f,0.5f);
        gameObject.GetComponent<RectTransform>().pivot = _defaultPivot;
        icon = GetComponent<Image>();
        rigidBody.simulated = false;
    }
    public Vector2 scale;
    private bool _connected;

    private void Update()
    {
        if (instantiated == true)
        {
            rigidBody.simulated = true;
        }
    }

    public void OnBeginDrag(PointerEventData eventData)
    {
        if(spawned==true)return;
        gameObject.transform.position = _originalPosition;
        gameObject.GetComponent<RectTransform>().pivot = pivot;
        parentAfterDrag = transform.parent;
        icon.raycastTarget = false;
        transform.SetParent(transform.root);
        transform.SetAsLastSibling();
    }

    public void OnDrag(PointerEventData eventData)
    {
        if(spawned==true)return;
        transform.position = Input.mousePosition;
        if (eventData.pointerCurrentRaycast.gameObject != null && eventData.pointerCurrentRaycast.gameObject.CompareTag("Grid"))
        {
            gameObject.GetComponent<RectTransform>().pivot = pivot;
            var underObj = eventData.pointerCurrentRaycast.gameObject;
            transform.position = underObj.transform.position;
        }
    }

    public void OnEndDrag(PointerEventData eventData)
    {
        if(spawned==true)return; 
        icon.raycastTarget = true;
        transform.SetParent(parentAfterDrag);
        _originalPosition = transform.position;
        if (eventData.pointerCurrentRaycast.gameObject != null)
        {
            gameObject.GetComponent<RectTransform>().pivot = pivot;
            if (eventData.pointerCurrentRaycast.gameObject.CompareTag("Grid"))
            {
                gameObject.transform.localScale =assembleScale;
            }
            
            if(eventData.pointerCurrentRaycast.gameObject.CompareTag("Slot"))
            {
                Debug.Log("Slot");
                gameObject.transform.localScale = slotScale;
                gameObject.GetComponent<RectTransform>().pivot = _defaultPivot;
            }
        }
    }
}
