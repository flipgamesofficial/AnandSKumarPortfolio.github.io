using UnityEngine;
using UnityEngine.EventSystems;

public class ComponentSlots : MonoBehaviour,IDropHandler
{
    public bool connected;
    public int childCount;
    private bool _wheelLeftAdded = true;
    private bool _wheelRightAdded = true;
    public bool _bodyAdded;
    public GameObject _leftWheel, _rightWheel;
    public bool _bodySpawned,_added;
    private float _yPos;
    private GameObject _roverBody;
    private Camera _camera;
    
    private void Start()
    {
        childCount = transform.childCount;
        _camera = Camera.main;
    }

    private void Update()
    {
        if (_wheelLeftAdded == true && _wheelRightAdded == true)
        {
            _yPos = _leftWheel.transform.position.y;
            _rightWheel.transform.position=new Vector3(_rightWheel.transform.position.x,_yPos,0);
            var xscale =(_rightWheel.transform.position.x - _leftWheel.transform.position.x)/2;
            var midpoint = (_rightWheel.transform.localPosition + _leftWheel.transform.localPosition) / 2;
        }
    }
    
    public void OnDrop(PointerEventData eventData)
    {
        if (eventData == null || eventData.pointerDrag == null) return;
        var draggedObject = eventData.pointerDrag.GetComponent<Component_ID>();
        if (draggedObject == null) return;
        GameObject roverPart = eventData.pointerDrag;
        Component_ID roverProperties = roverPart.GetComponent<Component_ID>();
        roverProperties.parentAfterDrag = transform;
        childCount = transform.childCount;
        if (roverProperties.objectType == Component_ID.ObjectType.WheelLeft)
        {
            _wheelLeftAdded = true;
            _leftWheel = roverPart.gameObject;
        }
        if(roverProperties.objectType != Component_ID.ObjectType.BaseBody)
        {
            roverPart.gameObject.GetComponent<RectTransform>().localScale = 
            new Vector3(roverProperties.assembleScale.x,roverProperties.assembleScale.y,0);
        }
        if (roverProperties.objectType == Component_ID.ObjectType.WheelRight)
        {
            _wheelRightAdded = true;
            _rightWheel= roverPart.gameObject;
        }

        if (roverProperties.objectType == Component_ID.ObjectType.BaseBody)
        {
            _bodyAdded = true;
        }
    }

    private void OnCollisionEnter2D(Collision2D collision)
    {
        connected = true;
    }

    private void OnCollisionExit2D(Collision2D collision)
    {
        connected = false;
    }
}